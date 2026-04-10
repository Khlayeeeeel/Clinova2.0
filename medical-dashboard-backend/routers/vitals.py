from fastapi import APIRouter

router = APIRouter(prefix="/vitals", tags=["vitals"])

@router.get("")
async def get_all_vitals():
    return {"success": True, "message": "endpoint working"}

@router.get("/{id}")
async def get_vital_by_id(id: str):
    return {"success": True, "message": "endpoint working"}

@router.post("")
async def create_vital():
    return {"success": True, "message": "endpoint working"}

@router.put("/{id}")
async def update_vital(id: str):
    return {"success": True, "message": "endpoint working"}

@router.delete("/{id}")
async def delete_vital(id: str):
    return {"success": True, "message": "endpoint working"}
