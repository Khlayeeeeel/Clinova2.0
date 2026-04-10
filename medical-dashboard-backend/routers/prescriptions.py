from fastapi import APIRouter

router = APIRouter(prefix="/prescriptions", tags=["prescriptions"])

@router.get("")
async def get_all_prescriptions():
    return {"success": True, "message": "endpoint working"}

@router.get("/{id}")
async def get_prescription_by_id(id: str):
    return {"success": True, "message": "endpoint working"}

@router.post("")
async def create_prescription():
    return {"success": True, "message": "endpoint working"}

@router.put("/{id}")
async def update_prescription(id: str):
    return {"success": True, "message": "endpoint working"}

@router.delete("/{id}")
async def delete_prescription(id: str):
    return {"success": True, "message": "endpoint working"}
