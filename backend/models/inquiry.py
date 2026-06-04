from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime
from bson import ObjectId

class Inquiry(BaseModel):
    name: str
    email: EmailStr
    phone: str
    destination: Optional[str] = ""
    travel_date: Optional[str] = ""
    message: Optional[str] = ""
    status: str = "new"
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class InquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    destination: Optional[str] = ""
    travel_date: Optional[str] = ""
    message: Optional[str] = ""