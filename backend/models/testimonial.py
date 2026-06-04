from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from bson import ObjectId

class Testimonial(BaseModel):
    name: str
    location: str
    image: str
    rating: int = Field(ge=1, le=5)
    review: str
    approved: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class TestimonialCreate(BaseModel):
    name: str
    location: str
    image: str
    rating: int = Field(ge=1, le=5)
    review: str
    approved: bool = True