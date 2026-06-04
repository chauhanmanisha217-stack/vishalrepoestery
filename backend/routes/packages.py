from fastapi import APIRouter, HTTPException
from typing import List
from models.package import Package, PackageCreate

router = APIRouter()

@router.get("/packages")
async def get_all_packages():
    """Get all active packages"""
    from server import db
    packages = await db.packages.find({"active": True}).to_list(1000)
    for package in packages:
        package["id"] = str(package["_id"])
        del package["_id"]
    return packages

@router.get("/packages/{destination}")
async def get_packages_by_destination(destination: str):
    """Get packages by destination"""
    from server import db
    packages = await db.packages.find({"destination": destination, "active": True}).to_list(1000)
    for package in packages:
        package["id"] = str(package["_id"])
        del package["_id"]
    return packages

@router.get("/package/{package_id}")
async def get_package(package_id: str):
    """Get single package by ID"""
    from server import db
    from bson import ObjectId
    try:
        package = await db.packages.find_one({"_id": ObjectId(package_id)})
        if not package:
            raise HTTPException(status_code=404, detail="Package not found")
        package["id"] = str(package["_id"])
        del package["_id"]
        return package
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/package", response_model=dict)
async def create_package(package: PackageCreate):
    """Create new package"""
    from server import db
    package_dict = package.dict()
    result = await db.packages.insert_one(package_dict)
    package_dict["id"] = str(result.inserted_id)
    return package_dict