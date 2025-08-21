from pydantic import BaseModel
from typing import List

class ClientInfo(BaseModel):
    id: int
    name: str
    project_status: str

class UpdateStatusRequest(BaseModel):
    client_id: int
    new_status: str

class StatusUpdateResponse(BaseModel):
    message: str
    client_id: int
    new_status: str