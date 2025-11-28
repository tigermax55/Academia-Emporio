from pydantic import BaseModel, Field
from typing import Optional, Dict
from datetime import datetime
from enum import Enum


class PaymentStatus(str, Enum):
    PENDING = "pending"
    PAID = "paid"
    FAILED = "failed"
    EXPIRED = "expired"


class PaymentTransaction(BaseModel):
    id: str = Field(default_factory=lambda: str(datetime.utcnow().timestamp()))
    user_id: str
    email: str
    stripe_session_id: str
    plan_id: str  # "category" or "complete"
    category_id: Optional[str] = None  # Only for category plan
    amount: float
    currency: str = "eur"
    status: PaymentStatus = PaymentStatus.PENDING
    payment_status: str = "unpaid"
    metadata: Optional[Dict] = None
    created_at: datetime = Field(default_factory=lambda: datetime.utcnow())
    updated_at: datetime = Field(default_factory=lambda: datetime.utcnow())


class CheckoutRequest(BaseModel):
    plan_id: str  # "category" or "complete"
    category_id: Optional[str] = None  # Required if plan_id is "category"
    origin_url: str


class CheckoutResponse(BaseModel):
    checkout_url: str
    session_id: str
