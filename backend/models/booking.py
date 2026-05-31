from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime
from bson import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return ObjectId(v)

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(type="string")

class Booking(BaseModel):
    id: Optional[PyObjectId] = Field(default_factory=PyObjectId, alias="_id")
    name: str
    email: EmailStr
    phone: str
    package_id: Optional[str] = None
    package_name: Optional[str] = None
    destination: str
    travel_date: Optional[datetime] = None
    number_of_people: int = 1
    special_requests: Optional[str] = ""
    status: str = "pending"  # pending, confirmed, cancelled
    total_amount: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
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
