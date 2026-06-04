from pydantic import BaseModel, Field
from typing import List, Optional, Any, Dict
from datetime import datetime
from bson import ObjectId

class Package(BaseModel):
    destination: str
    name: str
    duration: str
    price: str
    highlights: List[str]
    description: Optional[str] = ""
    places_covered: Optional[str] = ""  # New: e.g. "Delhi » Manali"
    special_attentions: Optional[str] = ""  # New: Promotional description
    tour_description: Optional[str] = ""  # New: Detailed tour narrative
    images: List[str] = []
    itinerary: Optional[List[Dict]] = []
    inclusions: Optional[List[str]] = []
    exclusions: Optional[List[str]] = []
    things_to_carry: Optional[List[str]] = []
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
    places_covered: Optional[str] = ""
    special_attentions: Optional[str] = ""
    tour_description: Optional[str] = ""
    images: List[str] = []
    itinerary: Optional[List[Dict]] = []
    inclusions: Optional[List[str]] = []
    exclusions: Optional[List[str]] = []
    things_to_carry: Optional[List[str]] = []
    active: bool = True
