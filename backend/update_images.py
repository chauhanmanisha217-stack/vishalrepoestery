import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Image URLs for each destination
destination_images = {
    "himachal": "https://images.unsplash.com/photo-1605649487212-326d83f16eab?w=800",
    "leh": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    "spiti": "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800",
    "kashmir": "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800",
    "rajasthan": "https://images.unsplash.com/photo-1524230659092-07f99a75c013?w=800",
    "kerala": "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800",
    "goa": "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
    "uttrakhand": "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"
}

async def update_images():
    print("🖼️  Adding images to all packages...")
    
    for dest, image_url in destination_images.items():
        result = await db.packages.update_many(
            {"destination": dest},
            {"$set": {"images": [image_url]}}
        )
        print(f"✓ Updated {result.modified_count} packages for {dest}")
    
    print("🎉 All package images updated!")

if __name__ == "__main__":
    asyncio.run(update_images())
