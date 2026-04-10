from fastapi import APIRouter

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

@router.get("/statistics")
async def get_statistics():
    return {"success": True, "message": "endpoint working"}
