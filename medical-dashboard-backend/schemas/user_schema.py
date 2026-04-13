from pydantic import BaseModel, Field
from typing import Optional
from datetime import date

class PatientCreate(BaseModel):
    first_name: str = Field(..., min_length=2, max_length=50)
    last_name: str = Field(..., min_length=2, max_length=50)
    phone: str = Field(..., min_length=10, max_length=15)
    dob: str = Field(...) # Normally date, but string is easier for UI initially (YYYY-MM-DD)
    gender: str = Field(...)
    blood_type: Optional[str] = None
    role: Optional[str] = None
    password: str = Field(..., min_length=6)

class LoginModel(BaseModel):
    medical_id: str
    password: str
