from typing import List
from fastapi import APIRouter, Depends
from app.schemas.client import ClientInfo, UpdateStatusRequest, StatusUpdateResponse
from app.services.client_service import ClientService
from app.dependencies import require_admin

router = APIRouter(prefix="/admin", tags=["admin"])

@router.get("/clients", response_model=List[ClientInfo])
async def get_all_clients(admin_user: dict = Depends(require_admin)):
    """Get all clients (admin only)"""
    return ClientService.get_all_clients_info()

@router.put("/update-status", response_model=StatusUpdateResponse)
async def update_client_status(
    update_request: UpdateStatusRequest,
    admin_user: dict = Depends(require_admin)
):
    """Update client status (admin only)"""
    return ClientService.update_client_project_status(update_request)