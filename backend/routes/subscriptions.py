from fastapi import APIRouter, HTTPException, Request
from datetime import datetime, timezone, timedelta
from typing import Optional
import os
import logging

from models import (
    CheckoutRequest, CheckoutResponse, PaymentTransaction, PaymentStatus,
    SubscriptionStatus, PlanType
)
from data import SUBSCRIPTION_PLANS
from emergentintegrations.payments.stripe.checkout import (
    StripeCheckout, CheckoutSessionRequest, CheckoutSessionResponse, CheckoutStatusResponse
)

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/subscriptions", tags=["subscriptions"])

# Database will be injected from main server
db = None
stripe_checkout = None

def set_db(database):
    global db
    db = database

def init_stripe(api_key: str, webhook_url: str):
    global stripe_checkout
    stripe_checkout = StripeCheckout(api_key=api_key, webhook_url=webhook_url)


@router.get("/plans")
async def get_plans():
    """Get available subscription plans"""
    return {"plans": SUBSCRIPTION_PLANS}


@router.post("/checkout", response_model=CheckoutResponse)
async def create_checkout(checkout_req: CheckoutRequest, request: Request):
    """Create Stripe checkout session"""
    from routes.auth import get_current_user
    
    # Get current user
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    # Validate plan
    plan = None
    for p in SUBSCRIPTION_PLANS:
        if p["id"] == checkout_req.plan_id:
            plan = p
            break
    
    if not plan:
        raise HTTPException(status_code=400, detail="Invalid plan ID")
    
    # For category plan, validate category
    if checkout_req.plan_id == "category" and not checkout_req.category_id:
        raise HTTPException(status_code=400, detail="Category ID required for category plan")
    
    # Build success/cancel URLs
    origin = checkout_req.origin_url.rstrip("/")
    success_url = f"{origin}/checkout/success?session_id={{CHECKOUT_SESSION_ID}}"
    cancel_url = f"{origin}/catalogo"
    
    # Create metadata
    metadata = {
        "user_id": user.id,
        "email": user.email,
        "plan_id": checkout_req.plan_id,
        "category_id": checkout_req.category_id or ""
    }
    
    try:
        # Create checkout session
        checkout_request = CheckoutSessionRequest(
            amount=plan["price"],
            currency=plan["currency"],
            success_url=success_url,
            cancel_url=cancel_url,
            metadata=metadata
        )
        
        session: CheckoutSessionResponse = await stripe_checkout.create_checkout_session(checkout_request)
        
        # Create payment transaction record
        transaction = PaymentTransaction(
            user_id=user.id,
            email=user.email,
            stripe_session_id=session.session_id,
            plan_id=checkout_req.plan_id,
            category_id=checkout_req.category_id,
            amount=plan["price"],
            currency=plan["currency"],
            status=PaymentStatus.PENDING,
            payment_status="unpaid",
            metadata=metadata
        )
        
        await db.payment_transactions.insert_one(transaction.dict())
        
        return CheckoutResponse(
            checkout_url=session.url,
            session_id=session.session_id
        )
        
    except Exception as e:
        logger.error(f"Error creating checkout session: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/status/{session_id}")
async def check_payment_status(session_id: str, request: Request):
    """Check payment status and update subscription if paid"""
    from routes.auth import get_current_user
    
    # Get current user
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    # Find transaction
    transaction = await db.payment_transactions.find_one({"stripe_session_id": session_id})
    if not transaction:
        raise HTTPException(status_code=404, detail="Transaction not found")
    
    # Check if already processed
    if transaction["status"] == PaymentStatus.PAID.value:
        user_doc = await db.users.find_one({"id": user.id})
        return {
            "status": "paid",
            "subscription": user_doc.get("subscription", {})
        }
    
    try:
        # Get status from Stripe
        status: CheckoutStatusResponse = await stripe_checkout.get_checkout_status(session_id)
        
        if status.payment_status == "paid":
            # Update transaction
            await db.payment_transactions.update_one(
                {"stripe_session_id": session_id},
                {
                    "$set": {
                        "status": PaymentStatus.PAID.value,
                        "payment_status": "paid",
                        "updated_at": datetime.now(timezone.utc)
                    }
                }
            )
            
            # Update user subscription
            plan_id = transaction["plan_id"]
            category_id = transaction.get("category_id")
            
            if plan_id == "complete":
                category_access = "all"
            else:
                # Get existing category access
                user_doc = await db.users.find_one({"id": user.id})
                existing_access = user_doc.get("subscription", {}).get("category_access", [])
                if isinstance(existing_access, str) and existing_access == "all":
                    category_access = "all"
                elif isinstance(existing_access, list):
                    category_access = list(set(existing_access + [category_id]))
                else:
                    category_access = [category_id]
            
            # Calculate period end (30 days from now)
            period_end = datetime.now(timezone.utc) + timedelta(days=30)
            
            await db.users.update_one(
                {"id": user.id},
                {
                    "$set": {
                        "subscription.status": SubscriptionStatus.ACTIVE.value,
                        "subscription.plan": plan_id,
                        "subscription.category_access": category_access,
                        "subscription.current_period_end": period_end,
                        "updated_at": datetime.now(timezone.utc)
                    }
                }
            )
            
            user_doc = await db.users.find_one({"id": user.id})
            return {
                "status": "paid",
                "subscription": user_doc.get("subscription", {})
            }
        
        elif status.status == "expired":
            await db.payment_transactions.update_one(
                {"stripe_session_id": session_id},
                {
                    "$set": {
                        "status": PaymentStatus.EXPIRED.value,
                        "updated_at": datetime.now(timezone.utc)
                    }
                }
            )
            return {"status": "expired", "subscription": None}
        
        else:
            return {"status": "pending", "subscription": None}
            
    except Exception as e:
        logger.error(f"Error checking payment status: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/my-subscription")
async def get_my_subscription(request: Request):
    """Get current user's subscription details"""
    from routes.auth import get_current_user
    
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    return {"subscription": user.subscription.dict()}
