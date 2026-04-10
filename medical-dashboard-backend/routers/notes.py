from fastapi import APIRouter

router = APIRouter(prefix="/notes", tags=["notes"])

@router.get("")
async def get_all_notes():
    return {"success": True, "message": "endpoint working"}

@router.get("/{id}")
async def get_note_by_id(id: str):
    return {"success": True, "message": "endpoint working"}

@router.post("")
async def create_note():
    return {"success": True, "message": "endpoint working"}

@router.put("/{id}")
async def update_note(id: str):
    return {"success": True, "message": "endpoint working"}

@router.delete("/{id}")
async def delete_note(id: str):
    return {"success": True, "message": "endpoint working"}
