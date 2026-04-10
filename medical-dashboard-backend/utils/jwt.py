import jwt
import os
from datetime import datetime, timedelta

# In a real app, this should be an environment variable. We will fallback to a dev key.
SECRET_KEY = os.getenv("SECRET_KEY", "super_secret_dev_key_for_medical_dashboard")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24  # 24 hours

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt
