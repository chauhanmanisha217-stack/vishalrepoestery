from pydantic import BaseModel, Field
from typing import List, Optional, Any
from datetime import datetime
from bson import ObjectId

class Package(BaseModel):
    destination: str
    name: str
    duration: str
    price: str
    highlights: List[str]
    description: Optional[str] = ""
    images: List[str] = []
    active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class PackageCreate(BaseModel):
    destination: str
    name: str
    duration: str
    price: str
    highlights: List[str]
    description: Optional[str] = ""
    images: List[str] = []
    active: bool = True
