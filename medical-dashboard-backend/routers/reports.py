from fastapi import APIRouter

router = APIRouter(prefix="/reports", tags=["reports"])

@router.get("")
async def get_all_reports():
    return {"success": True, "message": "endpoint working"}

@router.get("/{id}")
async def get_report_by_id(id: str):
    return {"success": True, "message": "endpoint working"}

@router.post("")
async def create_report():
    return {"success": True, "message": "endpoint working"}

@router.put("/{id}")
async def update_report(id: str):
    return {"success": True, "message": "endpoint working"}

@router.delete("/{id}")
async def delete_report(id: str):
    return {"success": True, "message": "endpoint working"}
