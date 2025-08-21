import json
import os
from app.config import settings
from app.utils.security import hash_password

def load_data() -> dict:
    """Load data from JSON database file"""
    try:
        with open(settings.db_file, 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        # Initialize default data if file doesn't exist
        default_data = get_default_data()
        save_data(default_data)
        return default_data

def save_data(data: dict) -> None:
    """Save data to JSON database file"""
    # Ensure directory exists
    os.makedirs(os.path.dirname(settings.db_file), exist_ok=True)
    
    with open(settings.db_file, 'w') as f:
        json.dump(data, f, indent=2)

def get_default_data() -> dict:
    """Return default database structure"""
    return {
        "users": [
            {
                "id": 1,
                "username": "client1",
                "password_hash": hash_password("password"),
                "name": "John Doe",
                "role": "client"
            },
            {
                "id": 2,
                "username": "client2", 
                "password_hash": hash_password("password"),
                "name": "Jane Smith",
                "role": "client"
            },
            {
                "id": 3,
                "username": "admin",
                "password_hash": hash_password("password"),
                "name": "Admin User",
                "role": "admin"
            }
        ],
        "clients": [
            {
                "id": 1,
                "name": "John Doe",
                "project_status": "In Review",
                "user_id": 1
            },
            {
                "id": 2,
                "name": "Jane Smith", 
                "project_status": "Approved",
                "user_id": 2
            }
        ]
    }

def get_user_by_username(username: str) -> dict:
    """Get user by username"""
    data = load_data()
    return next((u for u in data["users"] if u["username"] == username), None)

def get_user_by_id(user_id: int) -> dict:
    """Get user by ID"""
    data = load_data()
    return next((u for u in data["users"] if u["id"] == user_id), None)

def get_client_by_user_id(user_id: int) -> dict:
    """Get client by user ID"""
    data = load_data()
    return next((c for c in data["clients"] if c["user_id"] == user_id), None)

def get_client_by_id(client_id: int) -> dict:
    """Get client by client ID"""
    data = load_data()
    return next((c for c in data["clients"] if c["id"] == client_id), None)

def get_all_clients() -> list:
    """Get all clients"""
    data = load_data()
    return data["clients"]

def update_client_status(client_id: int, new_status: str) -> bool:
    """Update client status"""
    data = load_data()
    client = get_client_by_id(client_id)
    
    if client:
        # Find the client in the data and update
        for c in data["clients"]:
            if c["id"] == client_id:
                c["project_status"] = new_status
                break
        save_data(data)
        return True
    return False