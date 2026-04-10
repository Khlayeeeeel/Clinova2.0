from fastapi import APIRouter

router = APIRouter(prefix="/medications", tags=["medications"])

@router.get("")
async def get_all_medications():
    return {"success": True, "message": "endpoint working"}

@router.get("/{id}")
async def get_medication_by_id(id: str):
    return {"success": True, "message": "endpoint working"}

@router.post("")
async def create_medication():
    return {"success": True, "message": "endpoint working"}

@router.put("/{id}")
async def update_medication(id: str):
    return {"success": True, "message": "endpoint working"}

@router.delete("/{id}")
async def delete_medication(id: str):
    return {"success": True, "message": "endpoint working"}
