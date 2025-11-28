from fastapi import APIRouter
from data import CATEGORIES

router = APIRouter(prefix="/categories", tags=["categories"])


@router.get("")
async def get_categories():
    """Get all categories with course counts"""
    return {"categories": CATEGORIES}


@router.get("/{category_id}")
async def get_category(category_id: str):
    """Get single category details"""
    for cat in CATEGORIES:
        if cat["id"] == category_id:
            return cat
    
    from fastapi import HTTPException
    raise HTTPException(status_code=404, detail="Category not found")
