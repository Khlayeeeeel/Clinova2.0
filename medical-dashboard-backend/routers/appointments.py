from fastapi import APIRouter

router = APIRouter(prefix="/appointments", tags=["appointments"])

@router.get("")
async def get_all_appointments():
    return {"success": True, "message": "endpoint working"}

@router.get("/{id}")
async def get_appointment_by_id(id: str):
    return {"success": True, "message": "endpoint working"}

@router.post("")
async def create_appointment():
    return {"success": True, "message": "endpoint working"}

@router.put("/{id}")
async def update_appointment(id: str):
    return {"success": True, "message": "endpoint working"}

@router.delete("/{id}")
async def delete_appointment(id: str):
    return {"success": True, "message": "endpoint working"}
