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

# Detailed packages with itinerary
packages_data = [
    # HIMACHAL PACKAGES
    {
        "destination": "himachal",
        "name": "Shimla Manali Tour",
        "duration": "6 Days / 5 Nights",
        "price": "₹15,999",
        "places_covered": "Delhi » Shimla » Manali",
        "special_attentions": "Himachal is dotted with many beautiful cities, Shimla and Manali are among them. These are the perfect destinations for family, friends, honeymoon couples and adventure enthusiasts. Explore the natural beauty, meadows, snowcapped mountains with your partner and cherish the memories for a lifetime.",
        "tour_description": "On arrival at Delhi airport or railway station, meet with our representative who will introduce you with your pilot driver and brief you about your tour. Now proceed to Shimla by drive (8-9 hrs approx), the Queen of Hills. On arrival check-in at hotel. Evening free for leisure. Overnight at hotel in Shimla. Next day post breakfast proceed to Manali via Kullu valley. Kullu is located on the banks of the Beas River. On arrival check in at hotel in Manali. Overnight at hotel.",
        "description": "Experience the best of Himachal with visits to Shimla - the Queen of Hills and Manali - the Valley of Gods. Perfect blend of sightseeing, adventure, and relaxation.",
        "highlights": ["Shimla Local Sightseeing", "Manali Adventure", "Rohtang Pass", "Solang Valley"],
        "images": ["https://images.unsplash.com/photo-1605649487212-326d83f16eab?w=800"],
        "itinerary": [
            {
                "day": 1,
                "title": "Arrival in Shimla",
                "description": "Arrive in Shimla, check-in to hotel. Evening visit to Mall Road and Ridge. Overnight in Shimla.",
                "activities": ["Mall Road shopping", "Ridge walk", "Christ Church visit", "Scandal Point"]
            },
            {
                "day": 2,
                "title": "Shimla Local Sightseeing",
                "description": "Full day Shimla sightseeing covering Kufri, Jakhoo Temple, and Viceregal Lodge.",
                "activities": ["Kufri adventure", "Jakhoo Temple", "Viceregal Lodge", "Indian Institute of Advanced Study"]
            },
            {
                "day": 3,
                "title": "Shimla to Manali",
                "description": "Drive to Manali (280 km, 7-8 hours). En-route visit Kullu valley. Check-in and relax.",
                "activities": ["Scenic drive through mountains", "Kullu Valley visit", "Beas River views"]
            },
            {
                "day": 4,
                "title": "Manali Local Sightseeing",
                "description": "Visit Hadimba Temple, Vashisht Hot Springs, Van Vihar, and Tibetan Monastery.",
                "activities": ["Hadimba Devi Temple", "Vashisht hot water springs", "Van Vihar", "Tibetan Monastery", "Mall Road shopping"]
            },
            {
                "day": 5,
                "title": "Solang Valley & Rohtang Pass",
                "description": "Full day excursion to Solang Valley and Rohtang Pass. Enjoy adventure activities.",
                "activities": ["Rohtang Pass visit (subject to availability)", "Solang Valley", "Paragliding", "Skiing", "Snow activities"]
            },
            {
                "day": 6,
                "title": "Departure",
                "description": "Check-out from hotel. Drop at Manali bus stand / airport. Trip ends with beautiful memories.",
                "activities": ["Shopping for souvenirs", "Departure"]
            }
        ],
        "inclusions": common_inclusions + ["Welcome drink on arrival", "Bonfire at hotel (if weather permits)"],
        "exclusions": common_exclusions + ["Rohtang Pass permit (₹500 per person)", "Adventure activities at Solang"],
        "things_to_carry": common_things_to_carry + ["Warm clothes", "Jacket and gloves"],
        "active": True
    },
    {
        "destination": "himachal",
        "name": "Kasol Tosh Trip",
        "duration": "5 Days / 4 Nights",
        "price": "₹12,999",
        "places_covered": "Delhi » Kasol » Tosh » Manikaran",
        "special_attentions": "Kasol is the hipster paradise of Himachal, nestled in the beautiful Parvati Valley. Perfect destination for backpackers, nature lovers, and those seeking peace in the mountains. Experience the Israeli culture, trek to hidden villages, and enjoy the serene riverside cafes.",
        "tour_description": "Arrive at Delhi and meet our representative. Proceed to Kasol by overnight Volvo bus or by private vehicle. On arrival in Kasol, check-in to your guesthouse. Day free for leisure - explore the cafes and riverside. Next day trek to Tosh village, a beautiful hamlet at 8000 ft altitude. Explore the village, meet locals, and enjoy mountain views. Return to Kasol for overnight stay.",
        "description": "Explore the hipster paradise of Kasol and trek to the beautiful village of Tosh. Perfect for nature lovers and backpackers.",
        "highlights": ["Kasol Village", "Tosh Trek", "Parvati Valley", "Camping"],
        "images": ["https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"],
        "itinerary": [
            {
                "day": 1,
                "title": "Arrival in Kasol",
                "description": "Arrive in Kasol, check-in to hotel/camp. Evening walk along Parvati River. Overnight in Kasol.",
                "activities": ["Parvati River walk", "Kasol market", "Cafe hopping", "Israeli food tasting"]
            },
            {
                "day": 2,
                "title": "Kasol to Tosh Trek",
                "description": "Trek to Tosh village (4 km, 2-3 hours). Explore the scenic village. Overnight in Tosh.",
                "activities": ["Tosh trek", "Village exploration", "Waterfall visit", "Mountain views"]
            },
            {
                "day": 3,
                "title": "Tosh to Kasol - Chalal Visit",
                "description": "Trek back to Kasol. Visit Chalal village. Evening bonfire and music.",
                "activities": ["Chalal village trek", "Music cafes", "Bonfire", "Local interaction"]
            },
            {
                "day": 4,
                "title": "Manikaran Excursion",
                "description": "Day trip to Manikaran Sahib hot springs and gurudwara. Return to Kasol.",
                "activities": ["Manikaran hot springs", "Gurudwara visit", "Langar (community lunch)", "Shopping"]
            },
            {
                "day": 5,
                "title": "Departure",
                "description": "Check-out and departure. Trip concludes with wonderful memories.",
                "activities": ["Last minute shopping", "Departure"]
            }
        ],
        "inclusions": common_inclusions + ["Camping equipment", "Bonfire arrangements"],
        "exclusions": common_exclusions + ["Trekking gear rental"],
        "things_to_carry": common_things_to_carry + ["Trekking shoes", "Backpack", "Water bottle", "Energy bars"],
        "active": True
    },
    {
        "destination": "leh",
        "name": "Leh Ladakh Complete Tour",
        "duration": "8 Days / 7 Nights",
        "price": "₹45,999",
        "places_covered": "Leh » Nubra Valley » Pangong Lake » Khardung La » Monasteries",
        "special_attentions": "Leh Ladakh is the land of high passes and adventure. Perfect destination for bike enthusiasts, adventure seekers, and nature photographers. Experience the world's highest motorable roads, stunning lakes, ancient monasteries, and the unique culture of Ladakh. Explore the breathtaking landscapes of Nubra Valley, the crystal blue waters of Pangong Lake, and the spiritual tranquility of Buddhist monasteries.",
        "tour_description": "On arrival at Leh airport, meet our representative and transfer to hotel. Complete day for rest and acclimatization (very important at high altitude). Light walk in the evening around Leh market. Next day visit Leh Palace, Shanti Stupa, Hall of Fame museum, Magnetic Hill and Sangam point where Indus and Zanskar rivers meet. Day 3 proceed to Nubra Valley via Khardung La Pass - the world's highest motorable road at 18,380 feet. Visit Diskit Monastery and enjoy double-humped camel safari at Hunder sand dunes. Overnight in Nubra Valley camps.",
        "description": "Complete Leh Ladakh experience covering Nubra Valley, Pangong Lake, Leh monasteries, and the world's highest motorable passes.",
        "highlights": ["Manali to Leh", "Royal Enfield Ride", "Complete Circuit", "All Permits"],
        "itinerary": [
            {
                "day": 1,
                "title": "Arrival in Leh",
                "description": "Arrive in Leh, transfer to hotel. Complete rest for acclimatization. Light walk in evening. Overnight in Leh.",
                "activities": ["Rest and acclimatization", "Light evening walk", "Oxygen level check"]
            },
            {
                "day": 2,
                "title": "Leh - Local Sightseeing (Monasteries)",
                "description": "After breakfast, proceed for sightseeing on the Leh – Manali Highway. Visit the Hemis Monastery, Thikshey Monastery, Rancho School (Druk Padma School) and Shey Palace. Return back to Leh for an overnight stay.",
                "activities": ["Hemis Monastery", "Thikshey Monastery", "Rancho School (Druk Padma School)", "Shey Palace", "Return to Leh"]
            },
            {
                "day": 3,
                "title": "Leh - Local Sightseeing",
                "description": "After breakfast, proceed for sightseeing on the Leh - Srinagar Highway. Visit the Hall of Fame - a museum maintained by the Indian Army, Kali Mata Temple (Spituk Monastery) & Gurudwara Patthar Sahib. Experience the Magnetic Hill which defies gravity and admire the confluence of Indus & Zanskar rivers (Sangam). Return back to Leh.",
                "activities": ["Hall of Fame Museum", "Spituk Monastery (Kali Mata Temple)", "Gurudwara Patthar Sahib", "Magnetic Hill", "Indus-Zanskar Sangam", "Optional: Light & Sound show at Hall of Fame"]
            },
            {
                "day": 4,
                "title": "Leh to Nubra Valley via Khardungla Pass",
                "description": "After breakfast, drive to Nubra Valley (the warmest region in Ladakh) via Khardungla Pass. En route, admire the spectacular views of the never ending snow-capped mountain ranges around Khardungla Pass (17,582 Ft / 5,359 Mts). Continue down to Nubra - known for its picturesque valley featuring sand dunes, bactarian camels, the swift Shyok River, and the Diskit Monastery. Upon reaching Nubra, check-in & relax. Late afternoon head out for camel rides, ATV ride options and walk around the quiet neighborhood.",
                "activities": ["Khardungla Pass (World's Highest Motorable Road)", "Spectacular mountain views", "Diskit Monastery", "Double-humped camel safari", "ATV ride options", "Sand dunes exploration"]
            },
            {
                "day": 5,
                "title": "Nubra - Excursion to Turtuk + Thang View Point",
                "description": "After breakfast drive to Turtuk (first time opened for tourists in 2010) which is a place annexed by India only after the 1971 war. The village of Turtuk is one of the only Balti villages in India and lies right next to the LOC. The village with the whole population of Muslims still resembles mini Pakistan. Explore the village offering views of beautiful Shyok Valley. Visit old Royal House, Gompas on plateau above Shyok River. Also visit Thang View Point (Last village of India, beyond which one can see the Indo-Pak border). Return to Nubra by evening.",
                "activities": ["Turtuk Village (Last village near LOC)", "Balti culture experience", "Traditional stone utensils", "Old Royal House", "Gompas above Shyok River", "Thang View Point (Indo-Pak border view)", "Shyok Valley views"]
            },
            {
                "day": 6,
                "title": "Nubra to Pangong Lake via Agyam-Shyok Route",
                "description": "After breakfast, start the day following the same route towards Leh until Khalsar. From Agyam bridge, take left route which leads to villages of Shyok and Durbuk. The road after Shyok is good but very steep. After Durbuk, take left towards Tangtse. Drive further to Pangong Lake - one of the largest and most beautiful natural brackish lakes in the Himalayas. Situated at 14000 ft, more than half of the lake is within Chinese Territory. Explore the lake area and walk along its banks, do bird watching. Spend evening walking along the shores.",
                "activities": ["Drive via Agyam-Shyok route", "Khalsar, Shyok, Durbuk villages", "Tangtse village", "Pangong Lake (14,270 ft)", "3 Idiots movie location", "Bird watching", "Lake shore walks", "Sunset at Pangong"]
            },
            {
                "day": 7,
                "title": "Pangong to Leh via Changla Pass",
                "description": "After breakfast, travel back to Leh. En-route take a short halt at Changla Pass (17,590 ft - third highest motorable pass in the world) to enjoy a cup of hot steaming tea. Continue drive back to Leh. Overnight stay in Leh.",
                "activities": ["Pangong sunrise photography", "Drive via Changla Pass (17,590 ft)", "Tea break at Changla", "Return to Leh", "Evening leisure"]
            },
            {
                "day": 8,
                "title": "Leh Airport Departure",
                "description": "After breakfast, get transferred to Leh Airport for boarding the flight to your destination. The drive from Leh to Kushok Bakula Airport takes about 20-30 minutes. Trip ends with lifetime memories.",
                "activities": ["Breakfast", "Airport transfer", "Departure"]
            }
        ],
        "inclusions": common_inclusions + [
            "Inner line permits for restricted areas",
            "Oxygen cylinder in vehicle",
            "Camping at Pangong Lake"
        ],
        "exclusions": common_exclusions + ["Bike rental (₹1500-2000 per day if opting for bike)"],
        "things_to_carry": common_things_to_carry + [
            "Heavy woolens (even in summer)",
            "Lip balm and moisturizer",
            "Diamox tablets for AMS",
            "Torch",
            "Power bank"
        ],
        "active": True
    },
    {
        "destination": "kashmir",
        "name": "Kashmir Honeymoon Package",
        "duration": "7 Days / 6 Nights",
        "price": "₹35,999",
        "places_covered": "Srinagar » Gulmarg » Pahalgam » Sonmarg » Dal Lake",
        "special_attentions": "Kashmir is truly Paradise on Earth, perfect for honeymooners and romantic couples. Experience the serenity of Dal Lake on a Shikara ride, walk through the beautiful Mughal Gardens, enjoy the snow-capped mountains of Gulmarg, and create lifetime memories in the valleys of Pahalgam. The natural beauty, pleasant weather, and romantic ambiance make Kashmir the ideal honeymoon destination.",
        "tour_description": "Arrive at Srinagar airport and transfer to your luxury houseboat on Dal Lake. Enjoy welcome drinks and evening Shikara ride on the serene lake, watching the floating gardens and sunset over the mountains. Next day visit the famous Mughal Gardens - Nishat Bagh (Garden of Pleasure), Shalimar Bagh (Abode of Love), and Chashme Shahi. Enjoy candlelight dinner on the houseboat. Day 3 drive to Gulmarg (52 km). Enjoy Gondola cable car ride to Apharwat Peak. Experience snow activities and photography. Overnight in Gulmarg.",
        "description": "Romantic Kashmir honeymoon covering Srinagar, Gulmarg, Pahalgam, and Sonmarg. Stay in houseboat, enjoy shikara rides, and create beautiful memories.",
        "highlights": ["All Destinations", "Houseboat", "Candlelight Dinner", "Private Shikara"],
        "itinerary": [
            {
                "day": 1,
                "title": "Arrival in Srinagar",
                "description": "Arrive in Srinagar, transfer to houseboat. Enjoy welcome drink. Evening shikara ride on Dal Lake. Overnight in houseboat.",
                "activities": ["Houseboat check-in", "Dal Lake shikara ride", "Floating market visit", "Sunset viewing"]
            },
            {
                "day": 2,
                "title": "Srinagar Local Sightseeing",
                "description": "Visit Mughal Gardens - Nishat, Shalimar, Chashme Shahi. Evening at Boulevard Road. Candlelight dinner.",
                "activities": ["Nishat Bagh", "Shalimar Bagh", "Chashme Shahi", "Pari Mahal", "Candlelight dinner on houseboat"]
            },
            {
                "day": 3,
                "title": "Srinagar to Gulmarg",
                "description": "Drive to Gulmarg (52 km, 2 hours). Enjoy Gondola ride. Stay overnight in Gulmarg.",
                "activities": ["Gondola cable car (Phase 1 & 2)", "Skiing/snow activities", "Apharwat Peak", "St. Mary's Church"]
            },
            {
                "day": 4,
                "title": "Gulmarg to Pahalgam",
                "description": "Drive to Pahalgam (140 km, 4-5 hours). En-route visit Awantipora ruins and saffron fields.",
                "activities": ["Saffron fields visit", "Awantipora temples", "Lidder River", "Pahalgam market"]
            },
            {
                "day": 5,
                "title": "Pahalgam Sightseeing",
                "description": "Visit Betaab Valley, Aru Valley, and Chandanwari. Enjoy pony rides and nature walks.",
                "activities": ["Betaab Valley", "Aru Valley", "Chandanwari", "Baisaran Valley", "Horse riding"]
            },
            {
                "day": 6,
                "title": "Pahalgam to Srinagar via Sonmarg",
                "description": "Visit Sonmarg en-route. Explore Thajiwas Glacier. Return to Srinagar houseboat.",
                "activities": ["Sonmarg meadows", "Thajiwas Glacier", "Horse ride to glacier", "Return to Srinagar"]
            },
            {
                "day": 7,
                "title": "Departure from Srinagar",
                "description": "Transfer to airport. Depart with beautiful memories of Kashmir.",
                "activities": ["Last minute shopping", "Airport drop"]
            }
        ],
        "inclusions": common_inclusions + [
            "2 nights houseboat stay in Srinagar",
            "Private shikara rides",
            "Candlelight dinner on houseboat",
            "Honeymoon decoration",
            "Cake and flowers on arrival"
        ],
        "exclusions": common_exclusions + ["Gondola cable car tickets (₹750-1800)", "Pony rides at valleys"],
        "things_to_carry": common_things_to_carry + ["Warm clothes", "Comfortable shoes for walking"],
        "active": True
    },
    {
        "destination": "spiti",
        "name": "Complete Spiti Circuit",
        "duration": "7 Days / 6 Nights",
        "price": "₹28,999",
        "places_covered": "Shimla » Kinnaur » Kalpa » Tabo » Kaza » Key Monastery » Chandratal",
        "special_attentions": "Spiti Valley is a cold desert mountain valley in the Himalayas, offering surreal landscapes and ancient Buddhist culture. Perfect for adventure seekers, photographers, and those seeking offbeat destinations. Experience the barren mountains, pristine lakes, ancient monasteries over 1000 years old, and the warm hospitality of locals. The journey through treacherous roads and high altitude passes makes it an unforgettable adventure.",
        "tour_description": "Start journey from Shimla/Manali. Drive through Narkanda and enter Kinnaur valley. Visit Sangla valley with its apple orchards and the beautiful Baspa River. Next day visit Chitkul, the last Indian village near Tibet border. Drive to Kalpa with stunning views of Kinnaur Kailash. Continue journey crossing into Spiti Valley. Visit Tabo Monastery, one of the oldest functioning Buddhist monasteries. Reach Kaza, the headquarters of Spiti Valley. Explore Key Monastery, Kibber village, Chicham bridge, and Hikkim post office.",
        "description": "Explore the cold desert of Spiti Valley with Key Monastery, Chandratal Lake, ancient villages, and breathtaking landscapes.",
        "highlights": ["Kaza", "Key Monastery", "Chandratal", "Kunzum Pass"],
        "itinerary": [
            {
                "day": 1,
                "title": "Shimla to Narkanda to Sangla",
                "description": "Start journey from Shimla. Drive through Narkanda, enter Kinnaur. Reach Sangla valley.",
                "activities": ["Narkanda views", "Kinnaur entry", "Baspa River", "Sangla valley"]
            },
            {
                "day": 2,
                "title": "Sangla to Chitkul to Kalpa",
                "description": "Visit Chitkul (last Indian village near Tibet border). Drive to Kalpa for overnight stay.",
                "activities": ["Chitkul village", "Indo-Tibet border", "Kalpa monastery", "Kinnaur Kailash views"]
            },
            {
                "day": 3,
                "title": "Kalpa to Tabo to Kaza",
                "description": "Cross into Spiti Valley. Visit Tabo Monastery (1000+ years old). Reach Kaza.",
                "activities": ["Tabo Monastery", "Ancient murals", "Spiti River", "Kaza town"]
            },
            {
                "day": 4,
                "title": "Kaza Local Sightseeing",
                "description": "Visit Key Monastery, Kibber village, Chicham bridge, and Hikkim post office.",
                "activities": ["Key Monastery", "Kibber (one of highest villages)", "Chicham Asia's highest bridge", "Hikkim highest post office", "Komic village"]
            },
            {
                "day": 5,
                "title": "Kaza to Chandratal",
                "description": "Drive to Chandratal Lake via Kunzum Pass. Camp near the Moon Lake.",
                "activities": ["Kunzum Pass", "Chandratal Lake trek", "Camping under stars", "Photography"]
            },
            {
                "day": 6,
                "title": "Chandratal to Manali",
                "description": "Trek back from Chandratal. Drive to Manali via Rohtang Pass.",
                "activities": ["Morning at lake", "Rohtang Pass", "Manali arrival", "Mall Road"]
            },
            {
                "day": 7,
                "title": "Departure from Manali",
                "description": "Departure from Manali. Trip ends.",
                "activities": ["Shopping", "Departure"]
            }
        ],
        "inclusions": common_inclusions + ["Camping at Chandratal with tents and sleeping bags", "All permits for Spiti"],
        "exclusions": common_exclusions,
        "things_to_carry": common_things_to_carry + [
            "Heavy winter clothes",
            "Trekking shoes",
            "Torch",
            "Personal medicines",
            "Dry fruits and energy bars",
            "Camera with extra batteries"
        ],
        "active": True
    }
]

# Add remaining packages with basic itinerary (I'll add a few more key ones)
additional_packages = [
    {
        "destination": "rajasthan",
        "name": "Rajasthan Heritage Tour",
        "duration": "10 Days / 9 Nights",
        "price": "₹45,999",
        "places_covered": "Jaipur » Pushkar » Jodhpur » Jaisalmer » Udaipur",
        "special_attentions": "Rajasthan is the land of kings, majestic forts, golden deserts, and royal heritage. Perfect destination for history enthusiasts, culture lovers, and those seeking the grandeur of India's royal past. Experience the vibrant colors of Rajasthan, stay in heritage hotels, witness folk dances, enjoy camel safaris in the Thar Desert, and explore magnificent palaces and forts that tell stories of valor and romance.",
        "tour_description": "Arrive in Jaipur, the Pink City. Visit the magnificent Amber Fort, climb up on elephant back, explore City Palace, admire Hawa Mahal (Palace of Winds), and visit Jantar Mantar astronomical observatory. Next day drive to Pushkar, the sacred town famous for Brahma Temple and holy lake. Visit Ajmer Sharif Dargah. Continue to Jodhpur, the Blue City. Explore Mehrangarh Fort - one of India's largest forts with stunning views, visit Jaswant Thada marble memorial, and walk through the blue painted old city.",
        "description": "Complete Rajasthan tour covering Jaipur, Jodhpur, Udaipur, Jaisalmer with heritage hotels and cultural experiences.",
        "highlights": ["Complete Rajasthan", "All Major Cities", "Heritage Hotels", "Cultural Shows"],
        "itinerary": [
            {"day": 1, "title": "Arrival in Jaipur", "description": "Arrive and check-in. Visit Birla Temple evening.", "activities": ["City Palace", "Jantar Mantar", "Hawa Mahal"]},
            {"day": 2, "title": "Jaipur Sightseeing", "description": "Full day Jaipur tour.", "activities": ["Amber Fort", "Jaigarh Fort", "Nahargarh Fort", "Albert Hall"]},
            {"day": 3, "title": "Jaipur to Pushkar to Ajmer", "description": "Visit Pushkar Lake and Ajmer Sharif.", "activities": ["Pushkar Lake", "Brahma Temple", "Ajmer Dargah"]},
            {"day": 4, "title": "Ajmer to Jodhpur", "description": "Drive to Jodhpur, Blue City tour.", "activities": ["Mehrangarh Fort", "Jaswant Thada", "Clock Tower", "Blue City walk"]},
            {"day": 5, "title": "Jodhpur to Jaisalmer", "description": "Drive to Golden City.", "activities": ["Jaisalmer Fort", "Havelis", "Desert preparation"]},
            {"day": 6, "title": "Jaisalmer Desert Safari", "description": "Full day desert experience.", "activities": ["Sam Sand Dunes", "Camel safari", "Desert camp", "Cultural evening"]},
            {"day": 7, "title": "Jaisalmer to Jodhpur to Udaipur", "description": "Drive to City of Lakes.", "activities": ["Ranakpur Jain Temples en-route", "Lake Pichola"]},
            {"day": 8, "title": "Udaipur Sightseeing", "description": "Explore the romantic city.", "activities": ["City Palace", "Lake Pichola boat ride", "Jag Mandir", "Sajjangarh Palace"]},
            {"day": 9, "title": "Udaipur Local", "description": "Visit nearby attractions.", "activities": ["Eklingji Temple", "Nagda Temples", "Shopping"]},
            {"day": 10, "title": "Departure", "description": "Check-out and departure.", "activities": ["Last minute shopping", "Airport drop"]}
        ],
        "inclusions": common_inclusions + ["Heritage hotel stays", "Desert camp stay", "Cultural show tickets", "Boat rides"],
        "exclusions": common_exclusions + ["Sound and light show tickets"],
        "things_to_carry": common_things_to_carry + ["Light cotton clothes", "Sunscreen"],
        "active": True
    },
    {
        "destination": "kerala",
        "name": "Kerala Complete Tour",
        "duration": "8 Days / 7 Nights",
        "price": "₹38,999",
        "places_covered": "Cochin » Munnar » Thekkady » Alleppey » Kumarakom",
        "special_attentions": "Kerala - God's Own Country, is blessed with serene backwaters, lush tea gardens, exotic wildlife, and beautiful beaches. Perfect destination for families, honeymooners, and nature enthusiasts. Experience the unique charm of houseboat cruises through backwaters, watch Kathakali performances, enjoy Ayurvedic spa treatments, spot wildlife in Periyar sanctuary, and explore the verdant hill stations covered with tea and spice plantations.",
        "tour_description": "Arrive at Cochin airport and drive to Munnar (130 km, 4 hours), the picturesque hill station. En-route visit Cheeyappara and Valara waterfalls. Check-in to hotel nestled among tea gardens. Next day visit Tea Museum to learn about tea processing, Mattupetty Dam with its beautiful lake, Echo Point where your voice echoes back, Kundala Lake for boating, and Top Station for panoramic views. Day 3 drive to Thekkady (110 km), home to Periyar Wildlife Sanctuary. Enjoy boat safari on Periyar Lake spotting elephants, bison, and various birds.",
        "description": "God's Own Country complete experience - Munnar tea gardens, Thekkady wildlife, Alleppey houseboats.",
        "highlights": ["Munnar, Thekkady, Alleppey", "Houseboat", "All Sightseeing", "Complete Experience"],
        "itinerary": [
            {"day": 1, "title": "Arrival in Cochin", "description": "Arrive and transfer to Munnar.", "activities": ["Cheeyappara Waterfalls", "Valara Waterfalls", "Tea gardens"]},
            {"day": 2, "title": "Munnar Sightseeing", "description": "Full day Munnar tour.", "activities": ["Tea Museum", "Mattupetty Dam", "Echo Point", "Kundala Lake", "Top Station"]},
            {"day": 3, "title": "Munnar to Thekkady", "description": "Drive to Thekkady wildlife sanctuary.", "activities": ["Periyar Lake", "Spice plantations", "Elephant ride"]},
            {"day": 4, "title": "Thekkady Activities", "description": "Wildlife and nature activities.", "activities": ["Boat safari", "Spice garden tour", "Bamboo rafting", "Nature walk"]},
            {"day": 5, "title": "Thekkady to Alleppey", "description": "Drive to Alleppey, board houseboat.", "activities": ["Houseboat check-in", "Backwater cruise", "Village views", "Sunset"]},
            {"day": 6, "title": "Houseboat to Cochin", "description": "Check-out from houseboat, drive to Cochin.", "activities": ["Cochin sightseeing", "Fort Kochi", "Chinese fishing nets", "Jew Town"]},
            {"day": 7, "title": "Cochin Local Tour", "description": "Complete Cochin exploration.", "activities": ["Mattancherry Palace", "St. Francis Church", "Marine Drive", "Kathakali show"]},
            {"day": 8, "title": "Departure", "description": "Airport transfer and departure.", "activities": ["Shopping", "Departure"]}
        ],
        "inclusions": common_inclusions + ["1 night houseboat stay with meals", "Kathakali show tickets", "Boat safari"],
        "exclusions": common_exclusions + ["Elephant ride charges"],
        "things_to_carry": common_things_to_carry + ["Light cotton clothes", "Mosquito repellent"],
        "active": True
    },
    {
        "destination": "goa",
        "name": "Goa Complete Package",
        "duration": "6 Days / 5 Nights",
        "price": "₹24,999",
        "places_covered": "North Goa » South Goa » Beaches » Churches » Forts",
        "special_attentions": "Goa is India's beach paradise, famous for its golden sand beaches, vibrant nightlife, Portuguese heritage, and water sports. Perfect destination for party lovers, beach enthusiasts, water sports adventurers, and those seeking a relaxed vacation. Experience the contrast between bustling North Goa beaches and serene South Goa coastline, explore historic churches and forts, enjoy fresh seafood at beach shacks, and party at famous clubs.",
        "tour_description": "Arrive at Goa airport and transfer to your beach resort. Day at leisure to relax on the beach and enjoy the sunset. Next day full day North Goa tour - visit Fort Aguada with stunning views, Baga Beach famous for water sports and nightlife, Calangute Beach known as the Queen of Beaches, Anjuna Flea Market for shopping, and Chapora Fort (Dil Chahta Hai fort). Day 3 enjoy water sports - parasailing, jet skiing, banana boat rides, bumper rides at Calangute/Baga beach. Evening visit beach shacks for seafood.",
        "description": "Complete Goa experience covering North and South Goa beaches, water sports, nightlife, and churches.",
        "highlights": ["North & South Goa", "Beach Activities", "Water Sports", "Nightlife"],
        "itinerary": [
            {"day": 1, "title": "Arrival in Goa", "description": "Arrive and check-in to beach resort.", "activities": ["Beach walk", "Sunset", "Welcome drink"]},
            {"day": 2, "title": "North Goa Tour", "description": "Full day North Goa sightseeing.", "activities": ["Fort Aguada", "Baga Beach", "Calangute Beach", "Anjuna Flea Market", "Chapora Fort"]},
            {"day": 3, "title": "Water Sports Day", "description": "Adventure day at Calangute/Baga.", "activities": ["Parasailing", "Jet Ski", "Banana Boat", "Bumper Ride", "Beach shacks"]},
            {"day": 4, "title": "South Goa Tour", "description": "Explore peaceful South Goa.", "activities": ["Basilica of Bom Jesus", "Se Cathedral", "Mangueshi Temple", "Colva Beach", "Palolem Beach"]},
            {"day": 5, "title": "Leisure & Shopping", "description": "Free day for beach and shopping.", "activities": ["Beach relaxation", "Shopping", "Spa", "Cruise (optional)"]},
            {"day": 6, "title": "Departure", "description": "Check-out and departure.", "activities": ["Last beach walk", "Airport transfer"]}
        ],
        "inclusions": common_inclusions + ["Beach resort stay", "Welcome drink", "Breakfast on beach"],
        "exclusions": common_exclusions + ["Water sports charges", "Cruise charges", "Nightclub entry"],
        "things_to_carry": common_things_to_carry + ["Beach wear", "Swimsuit", "Flip flops", "Sunglasses"],
        "active": True
    },
    {
        "destination": "uttrakhand",
        "name": "Char Dham Yatra",
        "duration": "10 Days / 9 Nights",
        "price": "₹42,999",
        "places_covered": "Haridwar » Barkot » Yamunotri » Uttarkashi » Gangotri » Guptkashi » Kedarnath » Badrinath",
        "special_attentions": "The Char Dham Yatra is one of the most sacred pilgrimages in Hinduism, covering the four holy abodes of Yamunotri, Gangotri, Kedarnath, and Badrinath nestled in the Himalayas. Perfect for spiritual seekers, devotees, and those seeking blessings of the divine. Experience the spiritual energy of these ancient temples, witness the source of holy rivers Yamuna and Ganga, trek through beautiful mountain paths, and seek blessings at the sacred shrines amidst breathtaking Himalayan scenery.",
        "tour_description": "Arrive at Haridwar, attend Ganga Aarti at Har Ki Pauri. Next day drive to Barkot, base for Yamunotri. Day 3 start early for Yamunotri temple (6 km trek from Jankichatti or hire pony/doli). Take holy dip in hot springs, visit Yamunotri temple dedicated to Goddess Yamuna. Return to Barkot. Drive to Uttarkashi next day via Gangnani hot springs. Day 5 excursion to Gangotri temple, origin of River Ganga. Visit Gangotri temple, Bhagirathi Shila, and witness the holy river emerging from Gaumukh glacier.",
        "description": "Complete Char Dham pilgrimage covering Yamunotri, Gangotri, Kedarnath, and Badrinath with comfortable stays.",
        "highlights": ["Yamunotri", "Gangotri", "Kedarnath", "Badrinath", "Complete Circuit"],
        "itinerary": [
            {"day": 1, "title": "Haridwar to Barkot", "description": "Arrive Haridwar, drive to Barkot.", "activities": ["Har Ki Pauri", "Ganga Aarti", "Drive to Barkot"]},
            {"day": 2, "title": "Yamunotri Darshan", "description": "Trek/ride to Yamunotri temple.", "activities": ["6 km trek to temple", "Hot springs", "Darshan", "Return"]},
            {"day": 3, "title": "Barkot to Uttarkashi", "description": "Drive to Uttarkashi.", "activities": ["Gangotri preparation", "Vishwanath Temple", "Ganga views"]},
            {"day": 4, "title": "Gangotri Darshan", "description": "Visit Gangotri temple and origin of Ganga.", "activities": ["Gangotri Temple", "Ganga origin", "Return to Uttarkashi"]},
            {"day": 5, "title": "Uttarkashi to Guptkashi", "description": "Drive towards Kedarnath base.", "activities": ["Mountain drive", "Rudraprayag", "Guptkashi"]},
            {"day": 6, "title": "Kedarnath Darshan", "description": "Trek/helicopter to Kedarnath.", "activities": ["Gaurikund to Kedarnath (18 km)", "Temple darshan", "Overnight near temple"]},
            {"day": 7, "title": "Kedarnath to Guptkashi", "description": "Return trek and drive to Guptkashi.", "activities": ["Morning darshan", "Trek back", "Rest"]},
            {"day": 8, "title": "Guptkashi to Badrinath", "description": "Drive to Badrinath.", "activities": ["Joshimath", "Valley of Flowers views", "Badrinath arrival"]},
            {"day": 9, "title": "Badrinath to Rudraprayag", "description": "Badrinath darshan and drive back.", "activities": ["Badrinath Temple", "Mana Village", "Vyas Gufa", "Bhim Pul"]},
            {"day": 10, "title": "Rudraprayag to Haridwar", "description": "Drive to Haridwar, departure.", "activities": ["Devprayag sangam", "Rishikesh (optional)", "Departure"]}
        ],
        "inclusions": common_inclusions + ["All temple darshans", "Helicopter tickets (if opted)", "Pony/doli charges (basic)"],
        "exclusions": common_exclusions + ["Helicopter charges", "Porter charges"],
        "things_to_carry": common_things_to_carry + ["Warm clothes", "Trekking shoes", "Walking stick", "Raincoat", "Torch"],
        "active": True
    }
]

packages_data.extend(additional_packages)

# Testimonials remain the same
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
    print("🌱 Starting database seeding with detailed itineraries...")
    
    # Clear existing data
    await db.packages.delete_many({})
    await db.testimonials.delete_many({})
    print("✓ Cleared existing data")
    
    # Insert packages
    result = await db.packages.insert_many(packages_data)
    print(f"✓ Inserted {len(result.inserted_ids)} packages with detailed itineraries")
    
    # Insert testimonials
    result = await db.testimonials.insert_many(testimonials_data)
    print(f"✓ Inserted {len(result.inserted_ids)} testimonials")
    
    print("🎉 Database seeding completed successfully with comprehensive itineraries!")

if __name__ == "__main__":
    asyncio.run(seed_database())
