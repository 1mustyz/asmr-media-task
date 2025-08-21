import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    # JWT Configuration
    secret_key: str = "your-secret-key-change-in-production"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    
    # Database Configuration
    db_file: str = "data/db.json"
    
    # CORS Configuration
    cors_origins: list = ["http://localhost:3000", "http://localhost:5173"]
    
    # File paths
    reports_directory: str = "data/reports"
    
    # App Configuration
    app_title: str = "Client Portal API"
    app_version: str = "1.0.0"
    
    class Config:
        env_file = ".env"

settings = Settings()