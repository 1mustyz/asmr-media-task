from typing import List
from fastapi import HTTPException, status
from app.database.json_db import get_client_by_user_id, get_all_clients, update_client_status, get_client_by_id
from app.schemas.client import ClientInfo, UpdateStatusRequest, StatusUpdateResponse

class ClientService:
    VALID_STATUSES = ["Draft", "In Review", "Approved", "Rejected"]
    
    @staticmethod
    def get_client_info_by_user_id(user_id: int) -> ClientInfo:
        """Get client information by user ID"""
        client = get_client_by_user_id(user_id)
        
        if not client:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Client information not found"
            )
        
        return ClientInfo(
            id=client["id"],
            name=client["name"],
            project_status=client["project_status"]
        )
    
    @staticmethod
    def get_all_clients_info() -> List[ClientInfo]:
        """Get all clients information"""
        clients = get_all_clients()
        
        return [
            ClientInfo(
                id=client["id"],
                name=client["name"],
                project_status=client["project_status"]
            ) for client in clients
        ]
    
    @staticmethod
    def update_client_project_status(update_request: UpdateStatusRequest) -> StatusUpdateResponse:
        """Update client project status"""
        # Validate status
        if update_request.new_status not in ClientService.VALID_STATUSES:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid status. Must be one of: {', '.join(ClientService.VALID_STATUSES)}"
            )
        
        # Get client to verify it exists
        client = get_client_by_id(update_request.client_id)
        if not client:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Client not found"
            )
        
        # Update status
        success = update_client_status(update_request.client_id, update_request.new_status)
        
        if not success:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to update client status"
            )
        
        return StatusUpdateResponse(
            message=f"Status updated successfully for {client['name']}",
            client_id=client["id"],
            new_status=update_request.new_status
        )