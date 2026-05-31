from fastapi import APIRouter, HTTPException
from typing import List
from models.booking import Booking, BookingCreate
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime

router = APIRouter()

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.post("/booking", response_model=dict)
async def create_booking(booking: BookingCreate):
    """Create new booking"""
    booking_dict = booking.dict()
    booking_dict["status"] = "pending"
    booking_dict["created_at"] = datetime.utcnow()
    booking_dict["updated_at"] = datetime.utcnow()
    
    result = await db.bookings.insert_one(booking_dict)
    booking_dict["id"] = str(result.inserted_id)
    
    return {
        "success": True,
        "message": "Booking created successfully",
        "booking_id": str(result.inserted_id)
    }

@router.get("/bookings", response_model=List[dict])
async def get_all_bookings():
    """Get all bookings (Admin)"""
    bookings = await db.bookings.find().sort("created_at", -1).to_list(1000)
    for booking in bookings:
        booking["id"] = str(booking["_id"])
    return bookings

@router.get("/booking/{booking_id}", response_model=dict)
async def get_booking(booking_id: str):
    """Get single booking"""
    from bson import ObjectId
    try:
        booking = await db.bookings.find_one({"_id": ObjectId(booking_id)})
        if not booking:
            raise HTTPException(status_code=404, detail="Booking not found")
        booking["id"] = str(booking["_id"])
        return booking
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
