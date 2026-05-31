from fastapi import APIRouter, HTTPException
from typing import List
from models.testimonial import Testimonial, TestimonialCreate
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime

router = APIRouter()

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.get("/testimonials", response_model=List[dict])
async def get_testimonials():
    """Get all approved testimonials"""
    testimonials = await db.testimonials.find({"approved": True}).to_list(1000)
    for testimonial in testimonials:
        testimonial["id"] = str(testimonial["_id"])
    return testimonials

@router.post("/testimonial", response_model=dict)
async def create_testimonial(testimonial: TestimonialCreate):
    """Create new testimonial"""
    testimonial_dict = testimonial.dict()
    testimonial_dict["created_at"] = datetime.utcnow()
    testimonial_dict["updated_at"] = datetime.utcnow()
    
    result = await db.testimonials.insert_one(testimonial_dict)
    testimonial_dict["id"] = str(result.inserted_id)
    
    return {
        "success": True,
        "message": "Testimonial created successfully",
        "testimonial_id": str(result.inserted_id)
    }

@router.get("/testimonial/{testimonial_id}", response_model=dict)
async def get_testimonial(testimonial_id: str):
    """Get single testimonial"""
    from bson import ObjectId
    try:
        testimonial = await db.testimonials.find_one({"_id": ObjectId(testimonial_id)})
        if not testimonial:
            raise HTTPException(status_code=404, detail="Testimonial not found")
        testimonial["id"] = str(testimonial["_id"])
        return testimonial
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
