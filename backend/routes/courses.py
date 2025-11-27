from fastapi import APIRouter, HTTPException, Request
from typing import List, Optional
import os
import logging
from datetime import datetime, timedelta

from data import COURSES, CATEGORIES, get_course_by_id, get_courses_by_category
from models import SubscriptionStatus

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/courses", tags=["courses"])

# Database will be injected from main server
db = None

def set_db(database):
    global db
    db = database


def check_course_access(user, course) -> bool:
    """Check if user has access to a course based on subscription"""
    if not user:
        return False
    
    subscription = user.subscription
    
    if subscription.status != SubscriptionStatus.ACTIVE:
        return False
    
    # Check if subscription is expired
    if subscription.current_period_end:
        if subscription.current_period_end < datetime.utcnow():
            return False
    
    # Complete plan has access to everything
    if subscription.category_access == "all":
        return True
    
    # Category plan - check if course category is in access list
    if isinstance(subscription.category_access, list):
        return course["category"] in subscription.category_access
    
    return False


@router.get("")
async def get_courses(request: Request, category: Optional[str] = None):
    """Get all courses with lock status based on user subscription"""
    from routes.auth import get_current_user
    
    user = await get_current_user(request)
    
    courses = COURSES
    if category:
        courses = get_courses_by_category(category)
    
    # Add lock status to each course
    result = []
    for course in courses:
        course_data = course.copy()
        course_data["is_locked"] = not check_course_access(user, course)
        result.append(course_data)
    
    return {"courses": result}


@router.get("/featured")
async def get_featured_courses(request: Request):
    """Get featured courses"""
    from routes.auth import get_current_user
    
    user = await get_current_user(request)
    
    featured = [c for c in COURSES if c.get("featured", False)]
    
    result = []
    for course in featured:
        course_data = course.copy()
        course_data["is_locked"] = not check_course_access(user, course)
        result.append(course_data)
    
    return {"courses": result}


@router.get("/{course_id}")
async def get_course(course_id: str, request: Request):
    """Get single course details"""
    from routes.auth import get_current_user
    
    user = await get_current_user(request)
    course = get_course_by_id(course_id)
    
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    course_data = course.copy()
    course_data["is_locked"] = not check_course_access(user, course)
    
    # Add mock modules/lessons (in future, this would come from database)
    course_data["modules"] = [
        {
            "id": "mod1",
            "title": "Módulo 1: Introducción",
            "lessons": [
                {"id": "les1", "title": "Bienvenida al curso", "duration": "5:30", "is_locked": course_data["is_locked"]},
                {"id": "les2", "title": "Configuración inicial", "duration": "12:45", "is_locked": course_data["is_locked"]},
            ]
        },
        {
            "id": "mod2",
            "title": "Módulo 2: Fundamentos",
            "lessons": [
                {"id": "les3", "title": "Conceptos básicos", "duration": "18:20", "is_locked": course_data["is_locked"]},
                {"id": "les4", "title": "Práctica guiada", "duration": "25:00", "is_locked": course_data["is_locked"]},
            ]
        }
    ]
    
    return course_data


@router.get("/{course_id}/lessons/{lesson_id}/video")
async def get_video_url(course_id: str, lesson_id: str, request: Request):
    """
    Get presigned URL for video streaming.
    In production, this will connect to MinIO.
    Currently returns a mock response.
    """
    from routes.auth import get_current_user
    
    user = await get_current_user(request)
    
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    course = get_course_by_id(course_id)
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    # Check access
    if not check_course_access(user, course):
        raise HTTPException(status_code=403, detail="No access to this course. Please subscribe.")
    
    # In production, this would generate a MinIO presigned URL
    # For now, return a mock response
    minio_endpoint = os.environ.get("MINIO_ENDPOINT")
    
    if minio_endpoint:
        # MinIO is configured - generate presigned URL
        # This is where you'd integrate with MinIO
        try:
            from minio import Minio
            
            client = Minio(
                minio_endpoint,
                access_key=os.environ.get("MINIO_ACCESS_KEY"),
                secret_key=os.environ.get("MINIO_SECRET_KEY"),
                secure=os.environ.get("MINIO_SECURE", "false").lower() == "true"
            )
            
            bucket = os.environ.get("MINIO_BUCKET", "academia-emporio")
            minio_key = f"{course['minio_path']}{lesson_id}.mp4"
            
            url = client.presigned_get_object(
                bucket,
                minio_key,
                expires=timedelta(hours=2)
            )
            
            return {
                "video_url": url,
                "expires_at": (datetime.utcnow() + timedelta(hours=2)).isoformat()
            }
            
        except Exception as e:
            logger.error(f"MinIO error: {e}")
            raise HTTPException(status_code=500, detail="Error accessing video storage")
    else:
        # Return mock response - MinIO not configured yet
        return {
            "video_url": None,
            "message": "MinIO not configured. Video URL will be available when connected to your Raspberry Pi storage.",
            "minio_path": f"{course['minio_path']}{lesson_id}.mp4",
            "expires_at": (datetime.utcnow() + timedelta(hours=2)).isoformat()
        }
