from fastapi import APIRouter, Depends
from app.schemas.client import ClientInfo
from app.services.client_service import ClientService
from app.services.file_service import FileService
from app.dependencies import require_client

router = APIRouter(prefix="/client", tags=["client"])

@router.get("/info", response_model=ClientInfo)
async def get_client_info(current_user: dict = Depends(require_client)):
    """Get current client's information"""
    return ClientService.get_client_info_by_user_id(current_user["id"])

@router.get("/download-report")
async def download_report(current_user: dict = Depends(require_client)):
    """Download client report"""
    return FileService.generate_report_for_user(current_user)