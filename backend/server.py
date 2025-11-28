from fastapi import FastAPI, APIRouter, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI(
    title="Academia Emporio API",
    description="API para la plataforma de cursos premium Academia Emporio",
    version="1.0.0"
)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Import and configure route modules
from routes import (
    auth_router, set_auth_db,
    subscriptions_router, set_subscriptions_db,
    courses_router, set_courses_db,
    categories_router,
    webhook_router, set_webhook_db
)

# Initialize databases for each router
set_auth_db(db)
set_subscriptions_db(db)
set_courses_db(db)
set_webhook_db(db)

@app.on_event("startup")
async def startup_event():
    """Initialize services on startup"""
    # Log Stripe configuration status
    stripe_key = os.environ.get('STRIPE_SECRET_KEY')
    stripe_price = os.environ.get('STRIPE_PRICE_ID')
    if stripe_key and stripe_price:
        logger.info(f"Stripe configured with price: {stripe_price[:20]}...")
    else:
        logger.warning("Stripe not fully configured - missing STRIPE_SECRET_KEY or STRIPE_PRICE_ID")
    logger.info("Academia Emporio API started successfully")
    logger.info(f"Stripe initialized with webhook: {webhook_url}")


# Define Models for status check
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# Health check endpoint
@api_router.get("/")
async def root():
    return {"message": "Academia Emporio API", "status": "healthy"}


@api_router.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "database": "connected",
        "stripe": "initialized"
    }


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# Stripe webhook endpoint
@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    """Handle Stripe webhook events"""
    try:
        body = await request.body()
        signature = request.headers.get("Stripe-Signature")
        
        from routes.subscriptions import stripe_checkout
        if stripe_checkout:
            webhook_response = await stripe_checkout.handle_webhook(body, signature)
            logger.info(f"Webhook received: {webhook_response.event_type}")
            return {"status": "success", "event_type": webhook_response.event_type}
        
        return {"status": "stripe not initialized"}
    except Exception as e:
        logger.error(f"Webhook error: {e}")
        return {"status": "error", "message": str(e)}


# Include all routers
api_router.include_router(auth_router)
api_router.include_router(subscriptions_router)
api_router.include_router(courses_router)
api_router.include_router(categories_router)

# Include the main router in the app
app.include_router(api_router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
    logger.info("Database connection closed")