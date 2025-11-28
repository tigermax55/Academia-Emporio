from pydantic import BaseModel, Field
from typing import Optional, List, Union
from datetime import datetime
from enum import Enum


class SubscriptionStatus(str, Enum):
    NONE = "none"
    ACTIVE = "active"
    CANCELLED = "cancelled"
    EXPIRED = "expired"


class PlanType(str, Enum):
    CATEGORY = "category"
    COMPLETE = "complete"


class Subscription(BaseModel):
    status: SubscriptionStatus = SubscriptionStatus.NONE
    plan: Optional[PlanType] = None
    category_access: Union[List[str], str, None] = None  # List of category IDs or "all"
    stripe_customer_id: Optional[str] = None
    stripe_subscription_id: Optional[str] = None
    current_period_end: Optional[datetime] = None


class User(BaseModel):
    id: str = Field(..., description="Google ID")
    email: str
    name: str
    picture: Optional[str] = None
    subscription: Subscription = Field(default_factory=Subscription)
    created_at: datetime = Field(default_factory=lambda: datetime.utcnow())
    updated_at: datetime = Field(default_factory=lambda: datetime.utcnow())


class UserSession(BaseModel):
    user_id: str
    session_token: str
    expires_at: datetime
    created_at: datetime = Field(default_factory=lambda: datetime.utcnow())


class SessionData(BaseModel):
    """Data received from Emergent Auth"""
    id: str
    email: str
    name: str
    picture: Optional[str] = None
    session_token: str


class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    picture: Optional[str] = None
    subscription: Subscription
