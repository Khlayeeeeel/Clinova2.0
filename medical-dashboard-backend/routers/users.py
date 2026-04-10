from fastapi import APIRouter

router = APIRouter(prefix="/users", tags=["users"])

@router.get("")
async def get_all_users():
    return {"success": True, "message": "endpoint working"}

@router.get("/{id}")
async def get_user_by_id(id: str):
    return {"success": True, "message": "endpoint working"}

@router.post("")
async def create_user():
    return {"success": True, "message": "endpoint working"}

@router.put("/{id}")
async def update_user(id: str):
    return {"success": True, "message": "endpoint working"}

@router.delete("/{id}")
async def delete_user(id: str):
    return {"success": True, "message": "endpoint working"}
