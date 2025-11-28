from fastapi import APIRouter, HTTPException, Request, Header
from datetime import datetime, timezone
from typing import Optional
import os
import logging
import stripe

from models import SubscriptionStatus

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/subscriptions", tags=["subscriptions"])

# Database will be injected from main server
db = None

# Stripe configuration
STRIPE_SECRET_KEY = os.environ.get('STRIPE_SECRET_KEY')
STRIPE_WEBHOOK_SECRET = os.environ.get('STRIPE_WEBHOOK_SECRET')
STRIPE_PRICE_ID = os.environ.get('STRIPE_PRICE_ID')  # price_... for 27€/month plan

# Initialize Stripe
if STRIPE_SECRET_KEY:
    stripe.api_key = STRIPE_SECRET_KEY


def set_db(database):
    global db
    db = database


# Single plan configuration
PLAN = {
    "id": "complete",
    "name": "Academia Emporio – Plan Completo",
    "price": 27.00,
    "original_price": 81.00,
    "currency": "eur",
    "interval": "month",
    "description": "Acceso TOTAL a toda la academia",
    "features": [
        "+100 cursos premium incluidos",
        "Todas las categorías desbloqueadas",
        "Nuevos cursos cada mes GRATIS",
        "Acceso de por vida al precio",
        "Soporte prioritario 24/7",
        "Certificados de finalización",
        "Comunidad privada exclusiva",
        "Bonus: Sesiones grupales mensuales"
    ]
}


@router.get("/plan")
async def get_plan():
    """Get the subscription plan details"""
    return {"plan": PLAN}


@router.get("/plans")
async def get_plans():
    """Get available subscription plans (legacy endpoint - returns single plan)"""
    return {"plans": [PLAN]}


@router.post("/checkout")
async def create_checkout_session(request: Request):
    """
    Create a Stripe Checkout session for subscription.
    Uses Stripe Billing with the configured price_id.
    """
    from routes.auth import get_current_user
    
    # Get current user
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Debes iniciar sesión para suscribirte")
    
    # Check if user already has active subscription
    if user.subscription and user.subscription.status == SubscriptionStatus.ACTIVE:
        raise HTTPException(status_code=400, detail="Ya tienes una suscripción activa")
    
    if not STRIPE_SECRET_KEY or not STRIPE_PRICE_ID:
        raise HTTPException(status_code=500, detail="Stripe no está configurado correctamente")
    
    try:
        # Get or create Stripe customer
        customer_id = None
        if user.subscription and user.subscription.stripe_customer_id:
            customer_id = user.subscription.stripe_customer_id
        else:
            # Create new customer
            customer = stripe.Customer.create(
                email=user.email,
                name=user.name,
                metadata={
                    "user_id": user.id
                }
            )
            customer_id = customer.id
            
            # Save customer ID to user
            await db.users.update_one(
                {"id": user.id},
                {"$set": {"subscription.stripe_customer_id": customer_id}}
            )
        
        # Parse origin URL from request
        body = await request.json()
        origin_url = body.get("origin_url", "https://payment-loop-fix-1.preview.emergentagent.com")
        origin = origin_url.rstrip("/")
        
        # Create Stripe Checkout Session for subscription
        checkout_session = stripe.checkout.Session.create(
            customer=customer_id,
            payment_method_types=["card"],
            mode="subscription",
            line_items=[{
                "price": STRIPE_PRICE_ID,
                "quantity": 1
            }],
            success_url=f"{origin}/checkout/success?session_id={{CHECKOUT_SESSION_ID}}",
            cancel_url=f"{origin}/catalogo",
            metadata={
                "user_id": user.id,
                "email": user.email
            },
            subscription_data={
                "metadata": {
                    "user_id": user.id,
                    "email": user.email
                }
            },
            allow_promotion_codes=True,
            billing_address_collection="auto",
            locale="es"
        )
        
        # Log the checkout session
        logger.info(f"Created checkout session {checkout_session.id} for user {user.email}")
        
        return {
            "checkout_url": checkout_session.url,
            "session_id": checkout_session.id
        }
        
    except stripe.error.StripeError as e:
        logger.error(f"Stripe error: {e}")
        raise HTTPException(status_code=500, detail=f"Error de Stripe: {str(e)}")
    except Exception as e:
        logger.error(f"Error creating checkout session: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/status/{session_id}")
async def check_checkout_status(session_id: str, request: Request):
    """
    Check checkout session status.
    Called after user returns from Stripe Checkout.
    """
    from routes.auth import get_current_user
    
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    try:
        # Retrieve the checkout session
        session = stripe.checkout.Session.retrieve(session_id)
        
        if session.payment_status == "paid":
            # Get updated user data
            user_doc = await db.users.find_one({"id": user.id})
            return {
                "status": "paid",
                "subscription": user_doc.get("subscription", {})
            }
        elif session.status == "expired":
            return {"status": "expired", "subscription": None}
        else:
            return {"status": "pending", "subscription": None}
            
    except stripe.error.StripeError as e:
        logger.error(f"Stripe error checking status: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/my-subscription")
async def get_my_subscription(request: Request):
    """Get current user's subscription details"""
    from routes.auth import get_current_user
    
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    return {"subscription": user.subscription.dict() if user.subscription else None}


@router.post("/portal")
async def create_customer_portal(request: Request):
    """
    Create a Stripe Customer Portal session.
    Allows users to manage their subscription, update payment method, cancel, etc.
    """
    from routes.auth import get_current_user
    
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    if not user.subscription or not user.subscription.stripe_customer_id:
        raise HTTPException(status_code=400, detail="No tienes una suscripción activa")
    
    try:
        body = await request.json()
        return_url = body.get("return_url", "https://payment-loop-fix-1.preview.emergentagent.com/catalogo")
        
        portal_session = stripe.billing_portal.Session.create(
            customer=user.subscription.stripe_customer_id,
            return_url=return_url
        )
        
        return {"portal_url": portal_session.url}
        
    except stripe.error.StripeError as e:
        logger.error(f"Stripe portal error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/cancel")
async def cancel_subscription(request: Request):
    """
    Cancel subscription at end of billing period.
    User keeps access until the period ends.
    """
    from routes.auth import get_current_user
    
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    if not user.subscription or not user.subscription.stripe_subscription_id:
        raise HTTPException(status_code=400, detail="No tienes una suscripción activa")
    
    try:
        # Cancel at period end (user keeps access until then)
        subscription = stripe.Subscription.modify(
            user.subscription.stripe_subscription_id,
            cancel_at_period_end=True
        )
        
        # Update user subscription status
        await db.users.update_one(
            {"id": user.id},
            {
                "$set": {
                    "subscription.status": SubscriptionStatus.CANCELLED.value,
                    "updated_at": datetime.now(timezone.utc)
                }
            }
        )
        
        logger.info(f"Subscription cancelled for user {user.email}")
        
        return {
            "message": "Suscripción cancelada. Mantendrás el acceso hasta el final del periodo.",
            "access_until": datetime.fromtimestamp(subscription.current_period_end, tz=timezone.utc).isoformat()
        }
        
    except stripe.error.StripeError as e:
        logger.error(f"Stripe cancel error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
