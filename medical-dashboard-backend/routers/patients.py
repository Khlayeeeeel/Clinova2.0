from fastapi import APIRouter

router = APIRouter(prefix="/patients", tags=["patients"])

@router.get("")
async def get_all_patients():
    return {"success": True, "message": "endpoint working"}

@router.get("/{id}")
async def get_patient_by_id(id: str):
    return {"success": True, "message": "endpoint working"}

@router.post("")
async def create_patient():
    return {"success": True, "message": "endpoint working"}

@router.put("/{id}")
async def update_patient(id: str):
    return {"success": True, "message": "endpoint working"}

@router.delete("/{id}")
async def delete_patient(id: str):
    return {"success": True, "message": "endpoint working"}
