from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

# FIX 1: Import directly from 'database.db' (not app.database.connection)
from database.db import db_manager

# FIX 2: Import directly from 'routers' (not app.routers)
from routers import (
    auth,
    patients,
    users,
    vitals,
    appointments,
    medications,
    reports,
    prescriptions,
    notes,
    dashboard
)

# 1. LIFESPAN MANAGEMENT
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Connect to DB
    await db_manager.connect_to_mongo()
    yield
    # Shutdown: Close connection
    await db_manager.close_mongo_connection()

# 2. APP INITIALIZATION
app = FastAPI(
    title="Medical Dashboard API",
    version="1.0.0",
    lifespan=lifespan
)

# 3. CORS SETTINGS
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 4. ROUTER INCLUSION
api_prefix = "/api"

app.include_router(auth.router, prefix=api_prefix, tags=["Authentication"])
app.include_router(patients.router, prefix=api_prefix, tags=["Patients"])
app.include_router(users.router, prefix=api_prefix, tags=["Users"])
app.include_router(appointments.router, prefix=api_prefix, tags=["Appointments"])
app.include_router(vitals.router, prefix=api_prefix, tags=["Medical / Vitals"])
app.include_router(medications.router, prefix=api_prefix, tags=["Medical / Medications"])
app.include_router(reports.router, prefix=api_prefix, tags=["Medical / Reports"])
app.include_router(prescriptions.router, prefix=api_prefix, tags=["Medical / Prescriptions"])
app.include_router(notes.router, prefix=api_prefix, tags=["Medical / Notes"])
app.include_router(dashboard.router, prefix=api_prefix, tags=["Statistics"])

# 5. ROOT ENDPOINT
@app.get("/", tags=["Root"])
async def root():
    return {
        "status": "online",
        "message": "Medical Dashboard API is running",
        "database": "connected"
    }