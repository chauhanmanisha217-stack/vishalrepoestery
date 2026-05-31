import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Seed data
packages_data = [
    # Himachal Packages
    {"destination": "himachal", "name": "Shimla Manali Tour", "duration": "6 Days / 5 Nights", "price": "₹15,999", "highlights": ["Shimla Local Sightseeing", "Manali Adventure", "Rohtang Pass", "Solang Valley"], "active": True},
    {"destination": "himachal", "name": "Kasol Tosh Trip", "duration": "5 Days / 4 Nights", "price": "₹12,999", "highlights": ["Kasol Village", "Tosh Trek", "Parvati Valley", "Camping"], "active": True},
    {"destination": "himachal", "name": "Jibhi Tirthan Valley", "duration": "4 Days / 3 Nights", "price": "₹10,999", "highlights": ["Jibhi Waterfall", "Tirthan River", "Nature Walks", "Local Culture"], "active": True},
    {"destination": "himachal", "name": "Dharamshala Dalhousie Tour", "duration": "5 Days / 4 Nights", "price": "₹13,999", "highlights": ["McLeod Ganj", "Dalai Lama Temple", "Khajjiar", "Dalhousie Sightseeing"], "active": True},
    {"destination": "himachal", "name": "Bir Billing Adventure Tour", "duration": "3 Days / 2 Nights", "price": "₹8,999", "highlights": ["Paragliding", "Bir Monastery", "Billing Valley", "Adventure Sports"], "active": True},
    
    # Leh Ladakh Packages
    {"destination": "leh", "name": "Leh Local Sightseeing", "duration": "3 Days / 2 Nights", "price": "₹18,999", "highlights": ["Leh Palace", "Shanti Stupa", "Magnetic Hill", "Hall of Fame"], "active": True},
    {"destination": "leh", "name": "Nubra Valley", "duration": "2 Days / 1 Night", "price": "₹15,999", "highlights": ["Khardung La Pass", "Diskit Monastery", "Hunder Sand Dunes", "Camel Safari"], "active": True},
    {"destination": "leh", "name": "Pangong Lake", "duration": "2 Days / 1 Night", "price": "₹16,999", "highlights": ["Pangong Tso Lake", "Chang La Pass", "3 Idiots Spot", "Camping"], "active": True},
    {"destination": "leh", "name": "Khardung La", "duration": "1 Day", "price": "₹8,999", "highlights": ["World's Highest Motorable Road", "Scenic Views", "Photo Opportunities"], "active": True},
    {"destination": "leh", "name": "Leh Bike Expedition", "duration": "8 Days / 7 Nights", "price": "₹45,999", "highlights": ["Manali to Leh", "Royal Enfield Ride", "Complete Circuit", "All Permits"], "active": True},
    
    # Spiti Valley Packages
    {"destination": "spiti", "name": "Complete Spiti Circuit", "duration": "7 Days / 6 Nights", "price": "₹28,999", "highlights": ["Kaza", "Key Monastery", "Chandratal", "Kunzum Pass"], "active": True},
    {"destination": "spiti", "name": "Chandratal Lake", "duration": "3 Days / 2 Nights", "price": "₹14,999", "highlights": ["Moon Lake", "Camping", "Photography", "Stargazing"], "active": True},
    {"destination": "spiti", "name": "Kaza Explorer", "duration": "4 Days / 3 Nights", "price": "₹18,999", "highlights": ["Kaza Town", "Key Monastery", "Kibber Village", "Chicham Bridge"], "active": True},
    {"destination": "spiti", "name": "Spiti Adventure Road Trip", "duration": "6 Days / 5 Nights", "price": "₹25,999", "highlights": ["Off-road Adventure", "Village Tours", "Cultural Experience"], "active": True},
    {"destination": "spiti", "name": "Spiti Camping Package", "duration": "5 Days / 4 Nights", "price": "₹22,999", "highlights": ["Riverside Camping", "Bonfire", "Local Cuisine", "Night Sky"], "active": True},
    
    # Kashmir Packages
    {"destination": "kashmir", "name": "Srinagar Package", "duration": "4 Days / 3 Nights", "price": "₹16,999", "highlights": ["Dal Lake", "Shikara Ride", "Mughal Gardens", "Houseboat Stay"], "active": True},
    {"destination": "kashmir", "name": "Gulmarg Package", "duration": "3 Days / 2 Nights", "price": "₹14,999", "highlights": ["Gondola Ride", "Skiing", "Snow Activities", "Meadows"], "active": True},
    {"destination": "kashmir", "name": "Sonmarg Package", "duration": "2 Days / 1 Night", "price": "₹12,999", "highlights": ["Thajiwas Glacier", "Horse Riding", "Meadow of Gold"], "active": True},
    {"destination": "kashmir", "name": "Pahalgam Package", "duration": "3 Days / 2 Nights", "price": "₹15,999", "highlights": ["Betaab Valley", "Aru Valley", "Lidder River", "Baisaran"], "active": True},
    {"destination": "kashmir", "name": "Kashmir Honeymoon Package", "duration": "7 Days / 6 Nights", "price": "₹35,999", "highlights": ["All Destinations", "Houseboat", "Candlelight Dinner", "Private Shikara"], "active": True},
    
    # Rajasthan Packages
    {"destination": "rajasthan", "name": "Jaipur Tour", "duration": "3 Days / 2 Nights", "price": "₹11,999", "highlights": ["Amber Fort", "City Palace", "Hawa Mahal", "Jantar Mantar"], "active": True},
    {"destination": "rajasthan", "name": "Jodhpur Tour", "duration": "3 Days / 2 Nights", "price": "₹12,999", "highlights": ["Mehrangarh Fort", "Blue City", "Jaswant Thada", "Clock Tower"], "active": True},
    {"destination": "rajasthan", "name": "Udaipur Tour", "duration": "3 Days / 2 Nights", "price": "₹13,999", "highlights": ["City Palace", "Lake Pichola", "Jag Mandir", "Boat Ride"], "active": True},
    {"destination": "rajasthan", "name": "Jaisalmer Tour", "duration": "3 Days / 2 Nights", "price": "₹14,999", "highlights": ["Golden Fort", "Desert Safari", "Camel Ride", "Cultural Evening"], "active": True},
    {"destination": "rajasthan", "name": "Rajasthan Heritage Tour", "duration": "10 Days / 9 Nights", "price": "₹45,999", "highlights": ["Complete Rajasthan", "All Major Cities", "Heritage Hotels", "Cultural Shows"], "active": True},
    
    # Kerala Packages
    {"destination": "kerala", "name": "Munnar Package", "duration": "3 Days / 2 Nights", "price": "₹12,999", "highlights": ["Tea Gardens", "Eravikulam Park", "Mattupetty Dam", "Echo Point"], "active": True},
    {"destination": "kerala", "name": "Alleppey Backwaters", "duration": "2 Days / 1 Night", "price": "₹14,999", "highlights": ["Houseboat Stay", "Backwater Cruise", "Kerala Cuisine", "Sunset Views"], "active": True},
    {"destination": "kerala", "name": "Thekkady Package", "duration": "3 Days / 2 Nights", "price": "₹11,999", "highlights": ["Periyar Wildlife", "Spice Plantation", "Bamboo Rafting", "Nature Walks"], "active": True},
    {"destination": "kerala", "name": "Wayanad Package", "duration": "4 Days / 3 Nights", "price": "₹15,999", "highlights": ["Waterfalls", "Wildlife Sanctuary", "Edakkal Caves", "Chembra Peak"], "active": True},
    {"destination": "kerala", "name": "Kerala Complete Tour", "duration": "8 Days / 7 Nights", "price": "₹38,999", "highlights": ["Munnar, Thekkady, Alleppey", "Houseboat", "All Sightseeing", "Complete Experience"], "active": True},
    
    # Goa Packages
    {"destination": "goa", "name": "North Goa Package", "duration": "4 Days / 3 Nights", "price": "₹13,999", "highlights": ["Baga Beach", "Calangute", "Anjuna", "Fort Aguada", "Water Sports"], "active": True},
    {"destination": "goa", "name": "South Goa Package", "duration": "4 Days / 3 Nights", "price": "₹12,999", "highlights": ["Palolem Beach", "Colva Beach", "Butterfly Beach", "Church Visit"], "active": True},
    {"destination": "goa", "name": "Goa Honeymoon Package", "duration": "5 Days / 4 Nights", "price": "₹22,999", "highlights": ["Beach Resort", "Candlelight Dinner", "Private Yacht", "Spa"], "active": True},
    {"destination": "goa", "name": "Goa Adventure Package", "duration": "3 Days / 2 Nights", "price": "₹14,999", "highlights": ["Water Sports", "Scuba Diving", "Parasailing", "Jet Ski"], "active": True},
    {"destination": "goa", "name": "Goa Luxury Beach Package", "duration": "6 Days / 5 Nights", "price": "₹35,999", "highlights": ["5-Star Resort", "Beach Activities", "Fine Dining", "Spa & Wellness"], "active": True},
    
    # Uttarakhand Packages
    {"destination": "uttrakhand", "name": "Nainital Package", "duration": "3 Days / 2 Nights", "price": "₹10,999", "highlights": ["Naini Lake", "Naina Devi Temple", "Mall Road", "Snow View Point"], "active": True},
    {"destination": "uttrakhand", "name": "Mussoorie Package", "duration": "4 Days / 3 Nights", "price": "₹12,999", "highlights": ["Kempty Falls", "Gun Hill", "Camel's Back Road", "Mall Road"], "active": True},
    {"destination": "uttrakhand", "name": "Auli Package", "duration": "4 Days / 3 Nights", "price": "₹16,999", "highlights": ["Skiing", "Ropeway", "Joshimath", "Snow Activities"], "active": True},
    {"destination": "uttrakhand", "name": "Kedarnath Yatra", "duration": "5 Days / 4 Nights", "price": "₹18,999", "highlights": ["Kedarnath Temple", "Helicopter Option", "Gaurikund Trek"], "active": True},
    {"destination": "uttrakhand", "name": "Char Dham Yatra", "duration": "10 Days / 9 Nights", "price": "₹42,999", "highlights": ["Yamunotri", "Gangotri", "Kedarnath", "Badrinath", "Complete Circuit"], "active": True},
]

testimonials_data = [
    {
        "name": "Rahul & Priya Sharma",
        "location": "Mumbai",
        "image": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHx0cmF2ZWwlMjB0ZWFtfGVufDB8fHx8MTc4MDIyOTI0NHww&ixlib=rb-4.1.0&q=85",
        "rating": 5,
        "review": "Our Kashmir honeymoon package was absolutely perfect! Pick My Trips took care of everything. Highly recommend!",
        "approved": True
    },
    {
        "name": "Anjali Verma",
        "location": "Delhi",
        "image": "https://images.unsplash.com/photo-1508904635850-d986b19765d0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHw0fHx0cmF2ZWwlMjB0ZWFtfGVufDB8fHx8MTc4MDIyOTI0NHww&ixlib=rb-4.1.0&q=85",
        "rating": 5,
        "review": "The Leh Ladakh bike trip was a dream come true. Professional service and amazing support throughout!",
        "approved": True
    },
    {
        "name": "Vikram Singh",
        "location": "Bangalore",
        "image": "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjB0ZWFtfGVufDB8fHx8MTc4MDIyOTI0NHww&ixlib=rb-4.1.0&q=85",
        "rating": 5,
        "review": "Best travel agency in India! Their Spiti Valley tour was well-organized and the team was very helpful.",
        "approved": True
    },
    {
        "name": "Neha & Amit Patel",
        "location": "Ahmedabad",
        "image": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHx0cmF2ZWwlMjB0ZWFtfGVufDB8fHx8MTc4MDIyOTI0NHww&ixlib=rb-4.1.0&q=85",
        "rating": 5,
        "review": "Kerala backwaters experience was magical! The houseboat stay was comfortable and food was delicious.",
        "approved": True
    }
]

async def seed_database():
    print("🌱 Starting database seeding...")
    
    # Clear existing data
    await db.packages.delete_many({})
    await db.testimonials.delete_many({})
    print("✓ Cleared existing data")
    
    # Insert packages
    result = await db.packages.insert_many(packages_data)
    print(f"✓ Inserted {len(result.inserted_ids)} packages")
    
    # Insert testimonials
    result = await db.testimonials.insert_many(testimonials_data)
    print(f"✓ Inserted {len(result.inserted_ids)} testimonials")
    
    print("🎉 Database seeding completed successfully!")

if __name__ == "__main__":
    asyncio.run(seed_database())
