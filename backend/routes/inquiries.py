from fastapi import APIRouter, HTTPException
from typing import List
from models.inquiry import Inquiry, InquiryCreate
from datetime import datetime

router = APIRouter()

@router.post("/inquiry", response_model=dict)
async def create_inquiry(inquiry: InquiryCreate):
    """Submit contact form inquiry"""
    from server import db
    inquiry_dict = inquiry.dict()
    inquiry_dict["status"] = "new"
    inquiry_dict["created_at"] = datetime.utcnow()
    inquiry_dict["updated_at"] = datetime.utcnow()
    
    result = await db.inquiries.insert_one(inquiry_dict)
    
    return {
        "success": True,
        "message": "Thank you for your inquiry! We'll get back to you within 24 hours.",
        "inquiry_id": str(result.inserted_id)
    }

@router.get("/inquiries", response_model=List[dict])
async def get_all_inquiries():
    """Get all inquiries (Admin)"""
    from server import db
    inquiries = await db.inquiries.find().sort("created_at", -1).to_list(1000)
    for inquiry in inquiries:
        inquiry["id"] = str(inquiry["_id"])
    return inquiries

@router.get("/inquiry/{inquiry_id}", response_model=dict)
async def get_inquiry(inquiry_id: str):
    """Get single inquiry"""
    from server import db
    from bson import ObjectId
    try:
        inquiry = await db.inquiries.find_one({"_id": ObjectId(inquiry_id)})
        if not inquiry:
            raise HTTPException(status_code=404, detail="Inquiry not found")
        inquiry["id"] = str(inquiry["_id"])
        return inquiry
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.put("/inquiry/{inquiry_id}/status", response_model=dict)
async def update_inquiry_status(inquiry_id: str, status: str):
    """Update inquiry status (Admin)"""
    from server import db
    from bson import ObjectId
    try:
        result = await db.inquiries.update_one(
            {"_id": ObjectId(inquiry_id)},
            {"$set": {"status": status, "updated_at": datetime.utcnow()}}
        )
        if result.modified_count == 0:
            raise HTTPException(status_code=404, detail="Inquiry not found")
        return {"success": True, "message": "Status updated successfully"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))