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

# Common inclusions and exclusions
common_inclusions = [
    "Accommodation in hotels/camps",
    "Daily breakfast and dinner",
    "All transfers and sightseeing by private vehicle",
    "Experienced driver cum guide",
    "All toll taxes, parking fees, fuel charges",
    "All applicable hotel taxes"
]

common_exclusions = [
    "Airfare / train fare",
    "Lunch and snacks",
    "Entry fees to monuments and parks",
    "Personal expenses like tips, laundry, telephone calls",
    "Travel insurance",
    "Anything not mentioned in inclusions"
]

common_things_to_carry = [
    "Valid ID proof (Aadhar, Passport, Driving License)",
    "Comfortable clothing and walking shoes",
    "Sunscreen, sunglasses, and cap",
    "Personal medicines and first-aid kit",
    "Camera and chargers",
    "Water bottle and snacks"
]

# All packages with original content
all_packages = [
    # ==================== HIMACHAL PRADESH PACKAGES ====================
    {
        "destination": "himachal",
        "name": "Shimla Manali Deluxe Tour",
        "duration": "6 Days / 5 Nights",
        "price": "₹15,999",
        "places_covered": "Delhi » Shimla » Kufri » Manali » Solang Valley » Rohtang Pass",
        "special_attentions": "Explore the Queen of Hills - Shimla and the Valley of Gods - Manali in this comprehensive tour. Perfect for families, couples, and adventure enthusiasts. Experience colonial charm, snow activities, and mountain beauty.",
        "tour_description": "Begin your Himachal journey from Delhi. Drive to Shimla through scenic mountain roads. Explore Mall Road, Ridge, Christ Church, and Jakhoo Temple. Visit Kufri for adventure activities. Continue to Manali via Kullu Valley. Enjoy river rafting opportunities. In Manali, visit Hadimba Temple, Vashisht hot springs, and Tibetan monasteries. Experience Solang Valley's adventure sports and Rohtang Pass snow activities.",
        "images": ["https://images.unsplash.com/photo-1605649487212-326d83f16eab?w=800"],
        "highlights": ["Mall Road Shimla", "Kufri Adventure", "Manali Sightseeing", "Solang Valley", "Rohtang Pass"],
        "itinerary": [
            {"day": 1, "title": "Delhi to Shimla", "description": "Drive from Delhi to Shimla (350 km, 8-9 hours). Check-in hotel. Evening Mall Road walk.", "activities": ["Scenic drive through mountains", "Hotel check-in", "Mall Road exploration", "Ridge walk"]},
            {"day": 2, "title": "Shimla Local Sightseeing", "description": "Full day Shimla sightseeing covering all major attractions.", "activities": ["Jakhoo Temple", "Christ Church", "Viceregal Lodge", "Scandal Point", "Shopping at Mall Road"]},
            {"day": 3, "title": "Shimla - Kufri - Manali", "description": "Morning visit to Kufri. Later drive to Manali via Kullu.", "activities": ["Kufri adventure park", "Horse riding", "Drive through Kullu Valley", "Beas River views", "Manali arrival"]},
            {"day": 4, "title": "Manali Local Sightseeing", "description": "Explore Manali's cultural and natural attractions.", "activities": ["Hadimba Temple", "Vashisht hot springs", "Tibetan Monastery", "Van Vihar", "Mall Road shopping"]},
            {"day": 5, "title": "Solang Valley & Rohtang Pass", "description": "Full day excursion to Solang Valley and Rohtang Pass.", "activities": ["Rohtang Pass visit", "Snow activities", "Solang Valley", "Paragliding", "Zorbing"]},
            {"day": 6, "title": "Manali to Delhi Departure", "description": "Check-out and drive to Delhi/Chandigarh for onward journey.", "activities": ["Breakfast", "Check-out", "Departure"]}
        ],
        "inclusions": common_inclusions,
        "exclusions": common_exclusions + ["Rohtang Pass permit ₹500", "Adventure activity charges"],
        "things_to_carry": common_things_to_carry + ["Warm clothes", "Jacket"],
        "active": True
    },
    {
        "destination": "himachal",
        "name": "Manali Budget Getaway",
        "duration": "4 Days / 3 Nights",
        "price": "₹8,999",
        "places_covered": "Delhi » Manali » Solang Valley",
        "special_attentions": "Budget-friendly Manali tour perfect for students and young travelers. Experience the essence of Manali with key attractions and adventure activities at an affordable price.",
        "tour_description": "Quick getaway to Manali from Delhi. Visit major Manali attractions including Hadimba Temple, Mall Road, Old Manali cafes. Enjoy Solang Valley adventure sports. Stay in comfortable budget accommodations.",
        "images": ["https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"],
        "highlights": ["Hadimba Temple", "Solang Valley", "Old Manali", "Mall Road"],
        "itinerary": [
            {"day": 1, "title": "Delhi to Manali", "description": "Overnight journey to Manali by Volvo bus.", "activities": ["Board Volvo from Delhi", "Overnight journey"]},
            {"day": 2, "title": "Manali Arrival & Local Tour", "description": "Morning arrival, check-in, local sightseeing.", "activities": ["Hotel check-in", "Hadimba Temple", "Vashisht Temple", "Mall Road"]},
            {"day": 3, "title": "Solang Valley Excursion", "description": "Full day at Solang Valley for adventure.", "activities": ["Solang Valley", "Paragliding", "Zorbing", "Ropeway", "Snow activities"]},
            {"day": 4, "title": "Departure", "description": "Check-out and board return Volvo to Delhi.", "activities": ["Shopping", "Departure"]}
        ],
        "inclusions": ["Hotel accommodation", "Breakfast", "Volvo tickets", "Local sightseeing"],
        "exclusions": common_exclusions,
        "things_to_carry": common_things_to_carry + ["Warm clothes"],
        "active": True
    },
    {
        "destination": "himachal",
        "name": "Kasol Tosh Backpacker Special",
        "duration": "5 Days / 4 Nights",
        "price": "₹12,999",
        "places_covered": "Delhi » Kasol » Tosh » Chalal » Manikaran",
        "special_attentions": "Explore Parvati Valley's hipster paradise. Trek to scenic villages, experience Israeli culture, riverside cafes, and mountain vibes. Perfect for backpackers and nature lovers.",
        "tour_description": "Journey to Kasol - India's mini Israel. Trek to Tosh village at 8000 ft. Explore Chalal village. Visit Manikaran's hot springs and Gurudwara. Experience riverside camping, music cafes, and local cuisine.",
        "images": ["https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"],
        "highlights": ["Kasol Village", "Tosh Trek", "Chalal", "Manikaran Hot Springs", "Riverside Camping"],
        "itinerary": [
            {"day": 1, "title": "Delhi to Kasol", "description": "Drive/bus to Kasol. Check-in to guesthouse.", "activities": ["Journey to Kasol", "Parvati River walk", "Cafe exploration"]},
            {"day": 2, "title": "Kasol to Tosh Trek", "description": "4 km trek to Tosh village.", "activities": ["Tosh trek", "Village exploration", "Mountain views", "Waterfall visit"]},
            {"day": 3, "title": "Tosh to Kasol via Chalal", "description": "Return to Kasol, visit Chalal village.", "activities": ["Trek back", "Chalal village", "Music cafes", "Bonfire"]},
            {"day": 4, "title": "Manikaran Excursion", "description": "Day trip to Manikaran hot springs.", "activities": ["Hot springs bath", "Gurudwara visit", "Langar", "Local market"]},
            {"day": 5, "title": "Kasol to Delhi", "description": "Depart for Delhi with memories.", "activities": ["Shopping", "Departure"]}
        ],
        "inclusions": common_inclusions + ["Camping equipment", "Bonfire"],
        "exclusions": common_exclusions,
        "things_to_carry": common_things_to_carry + ["Trekking shoes", "Backpack", "Energy bars"],
        "active": True
    },
    {
        "destination": "himachal",
        "name": "Dharamshala Dalhousie Heritage Tour",
        "duration": "5 Days / 4 Nights",
        "price": "₹13,999",
        "places_covered": "Pathankot » Dharamshala » McLeod Ganj » Dalhousie » Khajjiar",
        "special_attentions": "Discover Tibetan culture at McLeod Ganj and colonial charm at Dalhousie. Visit the residence of Dalai Lama, ancient churches, and India's mini Switzerland - Khajjiar.",
        "tour_description": "Experience the spiritual atmosphere of Dharamshala - home to Dalai Lama. Visit Tibetan monasteries, museums, and cricket stadium. Continue to Dalhousie's colonial architecture, churches, and Khajjiar's meadows.",
        "images": ["https://images.unsplash.com/photo-1605649487212-326d83f16eab?w=800"],
        "highlights": ["Dalai Lama Temple", "McLeod Ganj", "Khajjiar Mini Switzerland", "Dalhousie Churches"],
        "itinerary": [
            {"day": 1, "title": "Arrival Dharamshala", "description": "Arrive and explore local markets.", "activities": ["Check-in", "Local market", "Evening walk"]},
            {"day": 2, "title": "Dharamshala - McLeod Ganj", "description": "Full day McLeod Ganj sightseeing.", "activities": ["Dalai Lama Temple", "Tibetan Museum", "Bhagsu Waterfall", "St. John Church", "Tibetan market"]},
            {"day": 3, "title": "Dharamshala to Dalhousie", "description": "Drive to Dalhousie via scenic routes.", "activities": ["Scenic drive", "Panchpula", "Subhash Baoli", "Mall Road Dalhousie"]},
            {"day": 4, "title": "Khajjiar Excursion", "description": "Day trip to Khajjiar - Mini Switzerland.", "activities": ["Khajjiar Lake", "Horse riding", "Zorbing", "Kalatop Wildlife Sanctuary"]},
            {"day": 5, "title": "Departure", "description": "Drop at Pathankot for onward journey.", "activities": ["Breakfast", "Departure"]}
        ],
        "inclusions": common_inclusions,
        "exclusions": common_exclusions,
        "things_to_carry": common_things_to_carry,
        "active": True
    },
    {
        "destination": "himachal",
        "name": "Shimla Honeymoon Package",
        "duration": "4 Days / 3 Nights",
        "price": "₹18,999",
        "places_covered": "Chandigarh » Shimla » Kufri » Naldehra",
        "special_attentions": "Romantic Shimla honeymoon with luxury stay, candlelight dinners, and private sightseeing. Perfect for newlyweds seeking peaceful mountain romance.",
        "tour_description": "Luxury honeymoon in Shimla with romantic settings. Stay in premium hotels with valley views. Enjoy candlelight dinners, couple spa, and private sightseeing tours.",
        "images": ["https://images.unsplash.com/photo-1605649487212-326d83f16eab?w=800"],
        "highlights": ["Luxury Hotels", "Candlelight Dinner", "Couple Spa", "Private Sightseeing", "Honeymoon Suite"],
        "itinerary": [
            {"day": 1, "title": "Chandigarh to Shimla", "description": "Pick-up from Chandigarh, drive to Shimla. Check-in to honeymoon suite.", "activities": ["Scenic drive", "Honeymoon suite check-in", "Welcome drinks", "Flower decoration"]},
            {"day": 2, "title": "Shimla Romance", "description": "Couple sightseeing tour.", "activities": ["Mall Road walk", "Ridge photography", "Christ Church", "Candlelight dinner", "Couple spa"]},
            {"day": 3, "title": "Kufri & Naldehra", "description": "Visit Kufri and Naldehra golf course.", "activities": ["Kufri adventure", "Horse riding", "Naldehra golf course", "Romantic dinner"]},
            {"day": 4, "title": "Departure", "description": "Leisure morning, departure.", "activities": ["Breakfast in room", "Shopping", "Departure"]}
        ],
        "inclusions": common_inclusions + ["Honeymoon suite", "Candlelight dinners", "Flower decoration", "Cake"],
        "exclusions": common_exclusions,
        "things_to_carry": common_things_to_carry,
        "active": True
    },
    {
        "destination": "himachal",
        "name": "Manali Adventure Sports Package",
        "duration": "4 Days / 3 Nights",
        "price": "₹16,999",
        "places_covered": "Manali » Solang Valley » Rohtang Pass » Beas River",
        "special_attentions": "Adventure-packed Manali tour with paragliding, river rafting, skiing, zorbing, and snow activities. For thrill-seekers and adventure enthusiasts.",
        "tour_description": "Action-packed Manali adventure with all major sports. Paragliding at Solang, river rafting in Beas, snow activities at Rohtang, trekking, and mountain biking.",
        "images": ["https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"],
        "highlights": ["Paragliding", "River Rafting", "Skiing", "Zorbing", "Trekking"],
        "itinerary": [
            {"day": 1, "title": "Arrival Manali", "description": "Arrive and acclimatize.", "activities": ["Check-in", "Leisure walk", "Adventure briefing"]},
            {"day": 2, "title": "Solang Valley Adventures", "description": "Full day adventure sports.", "activities": ["Paragliding", "Zorbing", "Ropeway", "ATV rides", "Cable car"]},
            {"day": 3, "title": "River Rafting & Rohtang", "description": "Rafting and snow activities.", "activities": ["Beas River rafting", "Rohtang Pass", "Snow skiing", "Snowboarding", "Snow scooter"]},
            {"day": 4, "title": "Departure", "description": "Check-out and departure.", "activities": ["Breakfast", "Departure"]}
        ],
        "inclusions": common_inclusions + ["Paragliding", "River rafting", "Basic adventure activities"],
        "exclusions": common_exclusions + ["Premium adventure activities"],
        "things_to_carry": common_things_to_carry + ["Sports shoes", "Extra clothes"],
        "active": True
    },

    # ==================== LEH LADAKH PACKAGES ====================
    {
        "destination": "leh",
        "name": "Leh Ladakh Complete Circuit",
        "duration": "8 Days / 7 Nights",
        "price": "₹45,999",
        "places_covered": "Leh » Nubra Valley » Pangong Lake » Khardung La » Monasteries",
        "special_attentions": "Complete Leh Ladakh experience with Nubra Valley, Pangong Lake, world's highest passes, and ancient monasteries. Perfect for adventure and photography enthusiasts.",
        "tour_description": "Comprehensive Ladakh tour covering all major attractions. Cross Khardung La - world's highest motorable road. Visit Nubra's sand dunes and double-humped camels. Experience Pangong's changing colors. Explore ancient Buddhist monasteries.",
        "images": ["https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"],
        "highlights": ["Khardung La", "Nubra Valley", "Pangong Lake", "Monasteries", "Sangam Point"],
        "itinerary": [
            {"day": 1, "title": "Arrival Leh", "description": "Complete rest for acclimatization.", "activities": ["Airport pick-up", "Hotel rest", "Light evening walk", "Oxygen check"]},
            {"day": 2, "title": "Leh Monastery Circuit", "description": "Visit famous monasteries.", "activities": ["Hemis Monastery", "Thiksey Monastery", "Shey Palace", "Rancho School"]},
            {"day": 3, "title": "Leh Local Sightseeing", "description": "Sightseeing on Srinagar highway.", "activities": ["Hall of Fame", "Magnetic Hill", "Sangam Point", "Gurudwara Patthar Sahib", "Spituk Monastery"]},
            {"day": 4, "title": "Leh to Nubra via Khardung La", "description": "Cross highest motorable road.", "activities": ["Khardung La Pass (18,380 ft)", "Diskit Monastery", "Maitreya Buddha", "Camel safari", "Sand dunes"]},
            {"day": 5, "title": "Nubra - Turtuk Excursion", "description": "Visit last Indian village near LOC.", "activities": ["Turtuk village", "Balti culture", "Royal House", "Thang View Point", "Indo-Pak border views"]},
            {"day": 6, "title": "Nubra to Pangong", "description": "Drive to Pangong Lake.", "activities": ["Shyok route", "Pangong Lake", "3 Idiots location", "Lake photography", "Camping"]},
            {"day": 7, "title": "Pangong to Leh", "description": "Return via Changla Pass.", "activities": ["Sunrise at Pangong", "Changla Pass", "Tea break", "Return to Leh"]},
            {"day": 8, "title": "Departure", "description": "Airport drop.", "activities": ["Breakfast", "Shopping", "Airport transfer"]}
        ],
        "inclusions": common_inclusions + ["Inner line permits", "Oxygen cylinder", "Camping at Pangong"],
        "exclusions": common_exclusions,
        "things_to_carry": common_things_to_carry + ["Heavy woolens", "Diamox tablets", "Lip balm", "Torch"],
        "active": True
    },
    {
        "destination": "leh",
        "name": "Leh Srinagar Road Trip",
        "duration": "7 Days / 6 Nights",
        "price": "₹38,999",
        "places_covered": "Leh » Lamayuru » Kargil » Drass » Sonamarg » Srinagar",
        "special_attentions": "Epic Leh to Srinagar road journey through historic Kargil war zone, moonland landscapes, and Kashmir valley. Experience two contrasting regions in one trip.",
        "tour_description": "Drive from high-altitude desert of Ladakh to lush valleys of Kashmir. Visit Lamayuru Moonland, Kargil War Memorial, Drass - world's second coldest place, and beautiful Sonamarg meadows.",
        "images": ["https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"],
        "highlights": ["Lamayuru Moonland", "Kargil Memorial", "Drass", "Sonamarg", "Kashmir Valley"],
        "itinerary": [
            {"day": 1, "title": "Arrival Leh", "description": "Acclimatization day.", "activities": ["Rest", "Light walk", "Leh market"]},
            {"day": 2, "title": "Leh to Lamayuru", "description": "Visit Moonland and monasteries.", "activities": ["Magnetic Hill", "Sangam", "Lamayuru Monastery", "Moon landscapes", "Alchi Monastery"]},
            {"day": 3, "title": "Lamayuru to Kargil", "description": "Drive to Kargil.", "activities": ["Scenic drive", "Kargil town", "War Memorial"]},
            {"day": 4, "title": "Kargil to Drass to Sonamarg", "description": "Visit war zone and meadows.", "activities": ["Drass War Memorial", "Tiger Hill views", "Drive to Sonamarg", "Thajiwas Glacier"]},
            {"day": 5, "title": "Sonamarg to Srinagar", "description": "Enter Kashmir valley.", "activities": ["Zoji La Pass", "Kashmir valley entry", "Dal Lake", "Shikara ride"]},
            {"day": 6, "title": "Srinagar Local", "description": "Mughal gardens and city tour.", "activities": ["Mughal Gardens", "Shankaracharya Temple", "Shopping", "Houseboat experience"]},
            {"day": 7, "title": "Departure", "description": "Airport drop.", "activities": ["Breakfast", "Airport transfer"]}
        ],
        "inclusions": common_inclusions + ["All permits", "Shikara ride"],
        "exclusions": common_exclusions,
        "things_to_carry": common_things_to_carry + ["Warm clothes", "ID proofs"],
        "active": True
    },
    // Continue with more packages for remaining destinations...
]

# Add testimonials
testimonials_data = [
    {"name": "Rahul & Priya Sharma", "location": "Mumbai", "image": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400", "rating": 5, "review": "Kashmir honeymoon was absolutely perfect! Pick My Trips handled everything professionally.", "approved": True},
    {"name": "Anjali Verma", "location": "Delhi", "image": "https://images.unsplash.com/photo-1508904635850-d986b19765d0?w=400", "rating": 5, "review": "Leh Ladakh bike trip was a dream come true. Amazing support throughout the journey!", "approved": True},
    {"name": "Vikram Singh", "location": "Bangalore", "image": "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=400", "rating": 5, "review": "Best travel agency! Spiti Valley tour was well-organized and memorable.", "approved": True},
    {"name": "Neha & Amit Patel", "location": "Ahmedabad", "image": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400", "rating": 5, "review": "Kerala backwaters were magical! Houseboat stay was comfortable and relaxing.", "approved": True}
]

async def seed_all_packages():
    print("🌱 Starting comprehensive package seeding...")
    
    await db.packages.delete_many({})
    await db.testimonials.delete_many({})
    print("✓ Cleared existing data")
    
    result = await db.packages.insert_many(all_packages)
    print(f"✓ Inserted {len(result.inserted_ids)} comprehensive packages")
    
    result = await db.testimonials.insert_many(testimonials_data)
    print(f"✓ Inserted {len(result.inserted_ids)} testimonials")
    
    print("🎉 Comprehensive package seeding completed!")
    print(f"📦 Total packages available: {len(all_packages)}")

if __name__ == "__main__":
    asyncio.run(seed_all_packages())
