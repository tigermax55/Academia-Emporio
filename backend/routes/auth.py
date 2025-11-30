from fastapi import APIRouter, HTTPException, Request, Response
from datetime import datetime, timezone, timedelta
from typing import Optional
import logging

from models import User, UserSession, SessionData, UserResponse, Subscription, SubscriptionStatus
import os
import secrets
from authlib.integrations.starlette_client import OAuth
from fastapi.responses import RedirectResponse


logger = logging.getLogger(__name__)

router = APIRouter(prefix="/auth", tags=["auth"])

# Database will be injected from main server
db = None

def set_db(database):
    global db

# Google OAuth Configuration
oauth = OAuth()
oauth.register(
    name='google',
    client_id=os.environ.get("GOOGLE_CLIENT_ID"),
    client_secret=os.environ.get("GOOGLE_CLIENT_SECRET"),
    server_metadata_url='https://accounts.google.com/.well-known/openid-configuration',
    client_kwargs={'scope': 'openid email profile'}
)

    db = database


async def get_current_user(request: Request) -> Optional[User]:
    """Get current user from session token in cookie or header"""
    # Try cookie first
    session_token = request.cookies.get("session_token")
    
    # Fallback to header
    if not session_token:
        auth_header = request.headers.get("Authorization")
        if auth_header and auth_header.startswith("Bearer "):
            session_token = auth_header.replace("Bearer ", "")
    
    if not session_token:
        return None
    
    # Find session
    session = await db.user_sessions.find_one({
        "session_token": session_token,
        "expires_at": {"$gt": datetime.now(timezone.utc)}
    })
    
    if not session:
        return None
    
    # Find user
    user_doc = await db.users.find_one({"id": session["user_id"]})
    if not user_doc:
        return None
    
    return User(**user_doc)


@router.post("/session", response_model=UserResponse)
async def store_session(session_data: SessionData, request: Request, response: Response):
    """Store session from Emergent Auth and create/update user"""
    try:
        # Check if user exists
        existing_user = await db.users.find_one({"email": session_data.email})
        
        if existing_user:
            # Update existing user (don't overwrite subscription data)
            user_id = existing_user["id"]
            await db.users.update_one(
                {"id": user_id},
                {
                    "$set": {
                        "name": session_data.name,
                        "picture": session_data.picture,
                        "updated_at": datetime.now(timezone.utc)
                    }
                }
            )
            user_doc = await db.users.find_one({"id": user_id})
        else:
            # Create new user
            new_user = User(
                id=session_data.id,
                email=session_data.email,
                name=session_data.name,
                picture=session_data.picture,
                subscription=Subscription(),
                created_at=datetime.now(timezone.utc),
                updated_at=datetime.now(timezone.utc)
            )
            await db.users.insert_one(new_user.dict())
            user_doc = new_user.dict()
            user_id = session_data.id
        
        # Create session
        expires_at = datetime.now(timezone.utc) + timedelta(days=7)
        session = UserSession(
            user_id=user_id,
            session_token=session_data.session_token,
            expires_at=expires_at
        )
        
        # Delete old sessions for this user
        await db.user_sessions.delete_many({"user_id": user_id})
        
        # Insert new session
        await db.user_sessions.insert_one(session.dict())
        
        # Set cookie
        response.set_cookie(
            key="session_token",
            value=session_data.session_token,
            httponly=True,
            secure=True,
            samesite="none",
            max_age=7 * 24 * 60 * 60,  # 7 days
            path="/"
        )
        
        # Return user data
        user = User(**user_doc)
        return UserResponse(
            id=user.id,
            email=user.email,
            name=user.name,
            picture=user.picture,
            subscription=user.subscription
        )
        
    except Exception as e:
        logger.error(f"Error storing session: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/me", response_model=UserResponse)
async def get_me(request: Request):
    """Get current authenticated user"""
    user = await get_current_user(request)
    
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    return UserResponse(
        id=user.id,
        email=user.email,
        name=user.name,
        picture=user.picture,
        subscription=user.subscription
    )


@router.post("/logout")
async def logout(request: Request, response: Response):
    """Logout user and clear session"""
    session_token = request.cookies.get("session_token")
    
    if session_token:
        # Delete session from database
        await db.user_sessions.delete_many({"session_token": session_token})
    
    # Clear cookie
    response.delete_cookie(
        key="session_token",
        path="/",
        secure=True,
        samesite="none"
    )
    
    return {"message": "Logged out successfully"}
