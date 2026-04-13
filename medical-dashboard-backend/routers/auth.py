from fastapi import APIRouter, HTTPException, Depends, status, Header
from fastapi.responses import StreamingResponse
from schemas.user_schema import PatientCreate, LoginModel
from database.counters import get_next_sequence_number
from utils.hash import Hash
from utils.jwt import create_access_token
from utils.pdf_generator import generate_admission_card
from database.db import db_manager

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register-patient")
async def register_patient(
    patient: PatientCreate, 
    x_device_token: str = Header(None, description="Nurse Device Auth Token")
):
    # 1. Device Validation (simple mock validation for this feature)
    if x_device_token != "nurse-station-approved":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Unauthorized device. Only approved Nurse Stations can onboard patients."
        )

    # 2. Duplicate Check
    # Here we might check if a patient with the same full name & generic details exists.
    # For simplicity, we just proceed.
    
    # 3. Generate Sequential 8-Digit ID
    medical_id = await get_next_sequence_number("patient_id")
    
    # 4. Hash Password
    hashed_pass = Hash.bcrypt(patient.password)
    
    # 5. Save to MongoDB
    patient_doc = patient.model_dump()
    patient_doc["_id"] = medical_id  # Use the ID as Mongo _id
    patient_doc["password"] = hashed_pass
    patient_doc["role"] = patient.role or "patient"
    patient_doc["status"] = "active"
    
    try:
        await db_manager.db.users.insert_one(patient_doc)
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to create patient profile in DB")

    # 6. Generate PDF Admission Slip
    full_name = f"{patient.first_name} {patient.last_name}"
    pdf_buffer = generate_admission_card(full_name, medical_id, patient.password)
    
    # Return as StreamingResponse to immediately download the file
    headers = {
        'Content-Disposition': f'attachment; filename="admission_card_{medical_id}.pdf"'
    }
    
    return StreamingResponse(
        iter([pdf_buffer.getvalue()]), 
        media_type="application/pdf", 
        headers=headers
    )

@router.post("/login")
async def login(credentials: LoginModel):
    # 1. Fetch User by ID
    user = await db_manager.db.users.find_one({"_id": credentials.medical_id})
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )
        
    # 2. Verify Password Context
    if not Hash.verify(user["password"], credentials.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )
        
    # 3. Generate JWT Token
    jwt_data = {
        "sub": user["_id"],
        "role": user.get("role", "patient")
    }
    access_token = create_access_token(jwt_data)
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "role": user.get("role", "patient"),
        "medical_id": user["_id"],
        "name": f"{user.get('first_name', '')} {user.get('last_name', '')}".strip() or "User"
    }

@router.post("/logout")
async def logout():
    return {"success": True, "message": "Logged out successfully"}

@router.get("/me")
async def get_me():
    return {"success": True, "message": "User context endpoint"}
