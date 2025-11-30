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
    db = database

# Google OAuth Configuration
oauth = OAuth()
oauth.register(
    name='google',
    client_id=os.environ.get("GOOGLE_CLIENT_ID"),
    client_secret=os.environ.get("GOOGLE_CLIENT_SECRET"),
    server_metadata_url='https://accounts.google.com/.well-known/openid-configuration',
    client_kwargs={'scope': 'openid email profile'}
)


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





# ============ DEV/TEST LOGIN (Sin Google OAuth) ============

@router.get("/dev-login")
async def dev_login(request: Request, email: str = "demo@academiaemporio.com"):
    """Login de desarrollo sin OAuth - SOLO PARA TESTING"""
    if db is None:
        raise HTTPException(status_code=500, detail="Database not initialized")
    
    try:
        user_id = f"dev-user-{email.split('@')[0]}"
        name = email.split('@')[0].title()
        
        # Check if user exists
        existing_user = await db.users.find_one({"email": email})
        
        if not existing_user:
            # Create new user
            new_user = User(
                id=user_id,
                email=email,
                name=name,
                picture="https://via.placeholder.com/150",
                subscription=Subscription(),
                created_at=datetime.now(timezone.utc),
                updated_at=datetime.now(timezone.utc)
            )
            await db.users.insert_one(new_user.dict())
            logger.info(f"Created dev user: {email}")
        else:
            user_id = existing_user["id"]
            logger.info(f"Using existing dev user: {email}")

        # Create session
        session_token = secrets.token_urlsafe(32)
        expires_at = datetime.now(timezone.utc) + timedelta(days=7)
        
        # Delete old sessions
        await db.user_sessions.delete_many({"user_id": user_id})
        
        # Insert new session
        session = UserSession(
            user_id=user_id,
            session_token=session_token,
            expires_at=expires_at
        )
        await db.user_sessions.insert_one(session.dict())
        
        logger.info(f"Dev session created for: {email}")

        # Redirect to checkout
        frontend_url = os.environ.get("FRONTEND_URL", "http://localhost:3000")
        response = RedirectResponse(url=f"{frontend_url}/checkout")
        
        # Set cookie
        response.set_cookie(
            key="session_token",
            value=session_token,
            httponly=True,
            secure=True,
            samesite="none",
            max_age=7 * 24 * 60 * 60,
            path="/"
        )
        
        logger.info(f"Dev login successful, redirecting to checkout")
        return response

    except Exception as e:
        logger.error(f"Dev login error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# ============ GOOGLE OAUTH ENDPOINTS ============

@router.get("/google/login")
async def google_login(request: Request):
    """Redirect to Google OAuth login"""
    redirect_uri = request.url_for('google_callback')
    logger.info(f"Google login initiated, redirect_uri: {redirect_uri}")
    return await oauth.google.authorize_redirect(request, redirect_uri)


@router.get("/google/callback", name="google_callback")
async def google_callback(request: Request):
    """Handle Google OAuth callback"""
    try:
        # Get token from Google
        token = await oauth.google.authorize_access_token(request)
        user_info = token.get('userinfo')
        
        if not user_info:
            logger.error("No user info received from Google")
            raise HTTPException(status_code=400, detail="Failed to get user info from Google")

        google_id = user_info['sub']
        email = user_info['email']
        name = user_info.get('name', email.split('@')[0])
        picture = user_info.get('picture')

        logger.info(f"Google OAuth callback for: {email}")

        # Check if user exists
        existing_user = await db.users.find_one({"email": email})
        
        if existing_user:
            user_id = existing_user["id"]
            # Update user info
            await db.users.update_one(
                {"id": user_id},
                {
                    "$set": {
                        "name": name,
                        "picture": picture,
                        "updated_at": datetime.now(timezone.utc)
                    }
                }
            )
            logger.info(f"Updated existing user: {email}")
        else:
            # Create new user
            user_id = google_id
            new_user = User(
                id=user_id,
                email=email,
                name=name,
                picture=picture,
                subscription=Subscription(),
                created_at=datetime.now(timezone.utc),
                updated_at=datetime.now(timezone.utc)
            )
            await db.users.insert_one(new_user.dict())
            logger.info(f"Created new user: {email}")

        # Create session
        session_token = secrets.token_urlsafe(32)
        expires_at = datetime.now(timezone.utc) + timedelta(days=7)
        
        # Delete old sessions
        await db.user_sessions.delete_many({"user_id": user_id})
        
        # Insert new session
        session = UserSession(
            user_id=user_id,
            session_token=session_token,
            expires_at=expires_at
        )
        await db.user_sessions.insert_one(session.dict())
        
        logger.info(f"Session created for user: {email}")

        # Redirect to frontend
        frontend_url = os.environ.get("FRONTEND_URL", "http://localhost:3000")
        response = RedirectResponse(url=f"{frontend_url}/checkout")
        
        # Set cookie
        response.set_cookie(
            key="session_token",
            value=session_token,
            httponly=True,
            secure=True,
            samesite="none",
            max_age=7 * 24 * 60 * 60,  # 7 days
            path="/"
        )
        
        logger.info(f"Redirecting to: {frontend_url}/checkout")
        return response

    except Exception as e:
        logger.error(f"Google OAuth error: {e}")
        frontend_url = os.environ.get("FRONTEND_URL", "http://localhost:3000")
        return RedirectResponse(url=f"{frontend_url}/?error=auth_failed")
