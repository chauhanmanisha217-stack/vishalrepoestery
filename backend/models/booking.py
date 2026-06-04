from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime
from bson import ObjectId

class Booking(BaseModel):
    name: str
    email: EmailStr
    phone: str
    package_id: Optional[str] = None
    package_name: Optional[str] = None
    destination: str
    travel_date: Optional[str] = None
    number_of_people: int = 1
    special_requests: Optional[str] = ""
    status: str = "pending"
    total_amount: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class BookingCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    package_id: Optional[str] = None
    package_name: Optional[str] = None
    destination: str
    travel_date: Optional[str] = None
    number_of_people: int = 1
    special_requests: Optional[str] = ""
    total_amount: Optional[str] = None