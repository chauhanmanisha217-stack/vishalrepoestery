from fastapi import APIRouter, HTTPException
from typing import List
from models.package import Package, PackageCreate
from motor.motor_asyncio import AsyncIOMotorClient
import os

router = APIRouter()

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.get("/packages", response_model=List[dict])
async def get_all_packages():
    """Get all active packages"""
    packages = await db.packages.find({"active": True}).to_list(1000)
    for package in packages:
        package["id"] = str(package["_id"])
    return packages

@router.get("/packages/{destination}", response_model=List[dict])
async def get_packages_by_destination(destination: str):
    """Get packages by destination"""
    packages = await db.packages.find({"destination": destination, "active": True}).to_list(1000)
    for package in packages:
        package["id"] = str(package["_id"])
    return packages

@router.get("/package/{package_id}", response_model=dict)
async def get_package(package_id: str):
    """Get single package by ID"""
    from bson import ObjectId
    try:
        package = await db.packages.find_one({"_id": ObjectId(package_id)})
        if not package:
            raise HTTPException(status_code=404, detail="Package not found")
        package["id"] = str(package["_id"])
        return package
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/package", response_model=dict)
async def create_package(package: PackageCreate):
    """Create new package"""
    package_dict = package.dict()
    result = await db.packages.insert_one(package_dict)
    package_dict["id"] = str(result.inserted_id)
    return package_dict
