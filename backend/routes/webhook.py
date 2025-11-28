from fastapi import APIRouter, Request, HTTPException
from datetime import datetime, timezone
import os
import logging
import stripe

from models import SubscriptionStatus

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/webhook", tags=["webhooks"])

# Database will be injected from main server
db = None

# Stripe configuration
STRIPE_SECRET_KEY = os.environ.get('STRIPE_SECRET_KEY')
STRIPE_WEBHOOK_SECRET = os.environ.get('STRIPE_WEBHOOK_SECRET')

if STRIPE_SECRET_KEY:
    stripe.api_key = STRIPE_SECRET_KEY


def set_db(database):
    global db
    db = database


@router.post("/stripe")
async def stripe_webhook(request: Request):
    """
    Handle Stripe webhook events for subscription management.
    
    Events handled:
    - checkout.session.completed: User completed checkout, activate subscription
    - customer.subscription.updated: Subscription renewed or modified
    - customer.subscription.deleted: Subscription cancelled or expired
    - invoice.paid: Payment successful
    - invoice.payment_failed: Payment failed
    """
    payload = await request.body()
    sig_header = request.headers.get("stripe-signature")
    
    if not sig_header:
        logger.warning("Missing Stripe signature header")
        raise HTTPException(status_code=400, detail="Missing signature")
    
    try:
        # Verify webhook signature
        if STRIPE_WEBHOOK_SECRET:
            event = stripe.Webhook.construct_event(
                payload, sig_header, STRIPE_WEBHOOK_SECRET
            )
        else:
            # For testing without webhook secret
            import json
            event = stripe.Event.construct_from(
                json.loads(payload), stripe.api_key
            )
            
    except ValueError as e:
        logger.error(f"Invalid payload: {e}")
        raise HTTPException(status_code=400, detail="Invalid payload")
    except stripe.error.SignatureVerificationError as e:
        logger.error(f"Invalid signature: {e}")
        raise HTTPException(status_code=400, detail="Invalid signature")
    
    event_type = event["type"]
    data = event["data"]["object"]
    
    logger.info(f"Received Stripe webhook: {event_type}")
    
    try:
        if event_type == "checkout.session.completed":
            await handle_checkout_completed(data)
            
        elif event_type == "customer.subscription.updated":
            await handle_subscription_updated(data)
            
        elif event_type == "customer.subscription.deleted":
            await handle_subscription_deleted(data)
            
        elif event_type == "invoice.paid":
            await handle_invoice_paid(data)
            
        elif event_type == "invoice.payment_failed":
            await handle_payment_failed(data)
            
        else:
            logger.info(f"Unhandled event type: {event_type}")
            
    except Exception as e:
        logger.error(f"Error handling webhook {event_type}: {e}")
        # Don't raise - return 200 to prevent Stripe retries
        
    return {"status": "success", "event_type": event_type}


async def handle_checkout_completed(session):
    """
    Handle checkout.session.completed event.
    Activates user subscription when payment is successful.
    """
    logger.info(f"Processing checkout completed: {session['id']}")
    
    # Get user_id from metadata
    metadata = session.get("metadata", {})
    user_id = metadata.get("user_id")
    email = metadata.get("email")
    
    if not user_id:
        # Try to find user by customer email
        customer_email = session.get("customer_email") or session.get("customer_details", {}).get("email")
        if customer_email:
            user = await db.users.find_one({"email": customer_email})
            if user:
                user_id = user["id"]
    
    if not user_id:
        logger.error(f"No user_id found for checkout session {session['id']}")
        return
    
    # Get subscription details
    subscription_id = session.get("subscription")
    customer_id = session.get("customer")
    
    if subscription_id:
        # Retrieve full subscription details
        subscription = stripe.Subscription.retrieve(subscription_id)
        current_period_end = datetime.fromtimestamp(
            subscription.current_period_end, tz=timezone.utc
        )
    else:
        current_period_end = None
    
    # Update user subscription
    await db.users.update_one(
        {"id": user_id},
        {
            "$set": {
                "subscription.status": SubscriptionStatus.ACTIVE.value,
                "subscription.plan": "complete",
                "subscription.category_access": "all",
                "subscription.stripe_customer_id": customer_id,
                "subscription.stripe_subscription_id": subscription_id,
                "subscription.current_period_end": current_period_end,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    logger.info(f"Subscription activated for user {user_id}")


async def handle_subscription_updated(subscription):
    """
    Handle customer.subscription.updated event.
    Updates subscription status when renewed or modified.
    """
    subscription_id = subscription["id"]
    customer_id = subscription["customer"]
    status = subscription["status"]
    
    logger.info(f"Processing subscription update: {subscription_id}, status: {status}")
    
    # Find user by subscription ID or customer ID
    user = await db.users.find_one({
        "$or": [
            {"subscription.stripe_subscription_id": subscription_id},
            {"subscription.stripe_customer_id": customer_id}
        ]
    })
    
    if not user:
        logger.warning(f"No user found for subscription {subscription_id}")
        return
    
    # Map Stripe status to our status
    if status == "active":
        new_status = SubscriptionStatus.ACTIVE.value
    elif status in ["canceled", "unpaid", "past_due"]:
        new_status = SubscriptionStatus.CANCELLED.value
    else:
        new_status = user.get("subscription", {}).get("status", SubscriptionStatus.NONE.value)
    
    current_period_end = datetime.fromtimestamp(
        subscription["current_period_end"], tz=timezone.utc
    )
    
    # Update user
    await db.users.update_one(
        {"id": user["id"]},
        {
            "$set": {
                "subscription.status": new_status,
                "subscription.stripe_subscription_id": subscription_id,
                "subscription.current_period_end": current_period_end,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    logger.info(f"Subscription updated for user {user['id']}: {new_status}")


async def handle_subscription_deleted(subscription):
    """
    Handle customer.subscription.deleted event.
    Revokes access when subscription is cancelled or expired.
    """
    subscription_id = subscription["id"]
    customer_id = subscription["customer"]
    
    logger.info(f"Processing subscription deletion: {subscription_id}")
    
    # Find user
    user = await db.users.find_one({
        "$or": [
            {"subscription.stripe_subscription_id": subscription_id},
            {"subscription.stripe_customer_id": customer_id}
        ]
    })
    
    if not user:
        logger.warning(f"No user found for deleted subscription {subscription_id}")
        return
    
    # Revoke access
    await db.users.update_one(
        {"id": user["id"]},
        {
            "$set": {
                "subscription.status": SubscriptionStatus.EXPIRED.value,
                "subscription.category_access": None,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    logger.info(f"Subscription revoked for user {user['id']}")


async def handle_invoice_paid(invoice):
    """
    Handle invoice.paid event.
    Confirms successful payment and extends subscription.
    """
    subscription_id = invoice.get("subscription")
    customer_id = invoice["customer"]
    
    if not subscription_id:
        return
    
    logger.info(f"Processing invoice paid for subscription {subscription_id}")
    
    # Find user
    user = await db.users.find_one({
        "$or": [
            {"subscription.stripe_subscription_id": subscription_id},
            {"subscription.stripe_customer_id": customer_id}
        ]
    })
    
    if not user:
        logger.warning(f"No user found for invoice payment")
        return
    
    # Get subscription details for period end
    subscription = stripe.Subscription.retrieve(subscription_id)
    current_period_end = datetime.fromtimestamp(
        subscription.current_period_end, tz=timezone.utc
    )
    
    # Update subscription status to active
    await db.users.update_one(
        {"id": user["id"]},
        {
            "$set": {
                "subscription.status": SubscriptionStatus.ACTIVE.value,
                "subscription.current_period_end": current_period_end,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    logger.info(f"Invoice paid, subscription extended for user {user['id']}")


async def handle_payment_failed(invoice):
    """
    Handle invoice.payment_failed event.
    Marks subscription as past due when payment fails.
    """
    subscription_id = invoice.get("subscription")
    customer_id = invoice["customer"]
    
    if not subscription_id:
        return
    
    logger.info(f"Processing payment failure for subscription {subscription_id}")
    
    # Find user
    user = await db.users.find_one({
        "$or": [
            {"subscription.stripe_subscription_id": subscription_id},
            {"subscription.stripe_customer_id": customer_id}
        ]
    })
    
    if not user:
        logger.warning(f"No user found for failed payment")
        return
    
    # Update subscription status
    await db.users.update_one(
        {"id": user["id"]},
        {
            "$set": {
                "subscription.status": SubscriptionStatus.CANCELLED.value,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    logger.info(f"Payment failed, subscription marked as cancelled for user {user['id']}")
