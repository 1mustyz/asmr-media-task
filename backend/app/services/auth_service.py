from datetime import timedelta
from fastapi import HTTPException, status
from app.database.json_db import get_user_by_username
from app.utils.security import verify_password, create_access_token
from app.schemas.auth import LoginRequest, LoginResponse
from app.config import settings

class AuthService:
    @staticmethod
    def authenticate_user(login_request: LoginRequest) -> LoginResponse:
        """Authenticate user and return login response"""
        user = get_user_by_username(login_request.username)
        
        if not user or not verify_password(login_request.password, user["password_hash"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect username or password"
            )
        
        access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
        access_token = create_access_token(
            data={"sub": user["username"]}, 
            expires_delta=access_token_expires
        )
        
        return LoginResponse(
            access_token=access_token,
            token_type="bearer",
            user_info={
                "id": user["id"],
                "username": user["username"],
                "name": user["name"],
                "role": user["role"]
            }
        )