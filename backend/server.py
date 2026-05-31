from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path

# Import routes
from routes.packages import router as packages_router
from routes.bookings import router as bookings_router
from routes.inquiries import router as inquiries_router
from routes.testimonials import router as testimonials_router

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Health check endpoint
@api_router.get("/")
async def root():
    return {"message": "Pick My Trips API is running"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "service": "Pick My Trips API"}

# Include all routers
api_router.include_router(packages_router, tags=["Packages"])
api_router.include_router(bookings_router, tags=["Bookings"])
api_router.include_router(inquiries_router, tags=["Inquiries"])
api_router.include_router(testimonials_router, tags=["Testimonials"])

# Include the main API router in the app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
