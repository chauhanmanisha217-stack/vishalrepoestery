// Mock data for Pick My Trips website

export const destinations = [
  {
    id: 1,
    name: "Himachal Pradesh",
    slug: "himachal",
    image: "https://images.unsplash.com/photo-1621617249658-f7541ef42a93?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxoaW1hbGF5YXMlMjBtb3VudGFpbnN8ZW58MHx8fHwxNzgwMjI5MTkwfDA&ixlib=rb-4.1.0&q=85",
    description: "Experience the beauty of mountains, valleys, and serene landscapes"
  },
  {
    id: 2,
    name: "Leh Ladakh",
    slug: "leh",
    image: "https://images.unsplash.com/photo-1619837374214-f5b9eb80876d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwyfHxsZWglMjBsYWRha2h8ZW58MHx8fHwxNzgwMjI5MTkwfDA&ixlib=rb-4.1.0&q=85",
    description: "Explore the mesmerizing high-altitude desert and mountain passes"
  },
  {
    id: 3,
    name: "Spiti Valley",
    slug: "spiti",
    image: "https://images.unsplash.com/photo-1617159156637-dfb8655c9f95?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwzfHxzcGl0aSUyMHZhbGxleXxlbnwwfHx8fDE3ODAyMjkxOTB8MA&ixlib=rb-4.1.0&q=85",
    description: "Discover the cold desert beauty and ancient monasteries"
  },
  {
    id: 4,
    name: "Kashmir",
    slug: "kashmir",
    image: "https://images.unsplash.com/photo-1614591276564-7b3e69347a48?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxrYXNobWlyJTIwZGFsJTIwbGFrZXxlbnwwfHx8fDE3ODAyMjkxOTB8MA&ixlib=rb-4.1.0&q=85",
    description: "Paradise on Earth with stunning lakes and mountain views"
  },
  {
    id: 5,
    name: "Rajasthan",
    slug: "rajasthan",
    image: "https://images.unsplash.com/photo-1605944087400-8a5992d7b066?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHxyYWphc3RoYW4lMjBkZXNlcnR8ZW58MHx8fHwxNzgwMjI5MTk2fDA&ixlib=rb-4.1.0&q=85",
    description: "Royal heritage, majestic forts, and golden deserts"
  },
  {
    id: 6,
    name: "Kerala",
    slug: "kerala",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwxfHxrZXJhbGElMjBiYWNrd2F0ZXJzfGVufDB8fHx8MTc4MDIyOTE5Nnww&ixlib=rb-4.1.0&q=85",
    description: "God's Own Country with backwaters and lush greenery"
  },
  {
    id: 7,
    name: "Goa",
    slug: "goa",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHxnb2ElMjBiZWFjaHxlbnwwfHx8fDE3ODAyMjkxOTd8MA&ixlib=rb-4.1.0&q=85",
    description: "Sun, sand, and beaches with vibrant nightlife"
  },
  {
    id: 8,
    name: "Uttarakhand",
    slug: "uttrakhand",
    image: "https://images.unsplash.com/photo-1650341278999-d1b5142cfe30?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwzfHx1dHRhcmFraGFuZCUyMHRlbXBsZXxlbnwwfHx8fDE3ODAyMjkxOTZ8MA&ixlib=rb-4.1.0&q=85",
    description: "Sacred temples and pristine Himalayan beauty"
  }
];

export const packages = {
  himachal: [
    { 
      id: "1", 
      name: "Shimla Manali Tour", 
      duration: "6 Days / 5 Nights", 
      price: "₹15,999", 
      highlights: ["Shimla Local Sightseeing", "Manali Adventure", "Rohtang Pass", "Solang Valley"],
      destination: "himachal"
    },
    { id: 2, name: "Kasol Tosh Trip", duration: "5 Days / 4 Nights", price: "₹12,999", highlights: ["Kasol Village", "Tosh Trek", "Parvati Valley", "Camping"] },
    { id: 3, name: "Jibhi Tirthan Valley", duration: "4 Days / 3 Nights", price: "₹10,999", highlights: ["Jibhi Waterfall", "Tirthan River", "Nature Walks", "Local Culture"] },
    { id: 4, name: "Dharamshala Dalhousie Tour", duration: "5 Days / 4 Nights", price: "₹13,999", highlights: ["McLeod Ganj", "Dalai Lama Temple", "Khajjiar", "Dalhousie Sightseeing"] },
    { id: 5, name: "Bir Billing Adventure Tour", duration: "3 Days / 2 Nights", price: "₹8,999", highlights: ["Paragliding", "Bir Monastery", "Billing Valley", "Adventure Sports"] }
  ],
  leh: [
    { id: 6, name: "Leh Local Sightseeing", duration: "3 Days / 2 Nights", price: "₹18,999", highlights: ["Leh Palace", "Shanti Stupa", "Magnetic Hill", "Hall of Fame"] },
    { id: 7, name: "Nubra Valley", duration: "2 Days / 1 Night", price: "₹15,999", highlights: ["Khardung La Pass", "Diskit Monastery", "Hunder Sand Dunes", "Camel Safari"] },
    { id: 8, name: "Pangong Lake", duration: "2 Days / 1 Night", price: "₹16,999", highlights: ["Pangong Tso Lake", "Chang La Pass", "3 Idiots Spot", "Camping"] },
    { id: 9, name: "Khardung La", duration: "1 Day", price: "₹8,999", highlights: ["World's Highest Motorable Road", "Scenic Views", "Photo Opportunities"] },
    { id: 10, name: "Leh Bike Expedition", duration: "8 Days / 7 Nights", price: "₹45,999", highlights: ["Manali to Leh", "Royal Enfield Ride", "Complete Circuit", "All Permits"] }
  ],
  spiti: [
    { id: 11, name: "Complete Spiti Circuit", duration: "7 Days / 6 Nights", price: "₹28,999", highlights: ["Kaza", "Key Monastery", "Chandratal", "Kunzum Pass"] },
    { id: 12, name: "Chandratal Lake", duration: "3 Days / 2 Nights", price: "₹14,999", highlights: ["Moon Lake", "Camping", "Photography", "Stargazing"] },
    { id: 13, name: "Kaza Explorer", duration: "4 Days / 3 Nights", price: "₹18,999", highlights: ["Kaza Town", "Key Monastery", "Kibber Village", "Chicham Bridge"] },
    { id: 14, name: "Spiti Adventure Road Trip", duration: "6 Days / 5 Nights", price: "₹25,999", highlights: ["Off-road Adventure", "Village Tours", "Cultural Experience"] },
    { id: 15, name: "Spiti Camping Package", duration: "5 Days / 4 Nights", price: "₹22,999", highlights: ["Riverside Camping", "Bonfire", "Local Cuisine", "Night Sky"] }
  ],
  kashmir: [
    { id: 16, name: "Srinagar Package", duration: "4 Days / 3 Nights", price: "₹16,999", highlights: ["Dal Lake", "Shikara Ride", "Mughal Gardens", "Houseboat Stay"] },
    { id: 17, name: "Gulmarg Package", duration: "3 Days / 2 Nights", price: "₹14,999", highlights: ["Gondola Ride", "Skiing", "Snow Activities", "Meadows"] },
    { id: 18, name: "Sonmarg Package", duration: "2 Days / 1 Night", price: "₹12,999", highlights: ["Thajiwas Glacier", "Horse Riding", "Meadow of Gold"] },
    { id: 19, name: "Pahalgam Package", duration: "3 Days / 2 Nights", price: "₹15,999", highlights: ["Betaab Valley", "Aru Valley", "Lidder River", "Baisaran"] },
    { id: 20, name: "Kashmir Honeymoon Package", duration: "7 Days / 6 Nights", price: "₹35,999", highlights: ["All Destinations", "Houseboat", "Candlelight Dinner", "Private Shikara"] }
  ],
  rajasthan: [
    { id: 21, name: "Jaipur Tour", duration: "3 Days / 2 Nights", price: "₹11,999", highlights: ["Amber Fort", "City Palace", "Hawa Mahal", "Jantar Mantar"] },
    { id: 22, name: "Jodhpur Tour", duration: "3 Days / 2 Nights", price: "₹12,999", highlights: ["Mehrangarh Fort", "Blue City", "Jaswant Thada", "Clock Tower"] },
    { id: 23, name: "Udaipur Tour", duration: "3 Days / 2 Nights", price: "₹13,999", highlights: ["City Palace", "Lake Pichola", "Jag Mandir", "Boat Ride"] },
    { id: 24, name: "Jaisalmer Tour", duration: "3 Days / 2 Nights", price: "₹14,999", highlights: ["Golden Fort", "Desert Safari", "Camel Ride", "Cultural Evening"] },
    { id: 25, name: "Rajasthan Heritage Tour", duration: "10 Days / 9 Nights", price: "₹45,999", highlights: ["Complete Rajasthan", "All Major Cities", "Heritage Hotels", "Cultural Shows"] }
  ],
  kerala: [
    { id: 26, name: "Munnar Package", duration: "3 Days / 2 Nights", price: "₹12,999", highlights: ["Tea Gardens", "Eravikulam Park", "Mattupetty Dam", "Echo Point"] },
    { id: 27, name: "Alleppey Backwaters", duration: "2 Days / 1 Night", price: "₹14,999", highlights: ["Houseboat Stay", "Backwater Cruise", "Kerala Cuisine", "Sunset Views"] },
    { id: 28, name: "Thekkady Package", duration: "3 Days / 2 Nights", price: "₹11,999", highlights: ["Periyar Wildlife", "Spice Plantation", "Bamboo Rafting", "Nature Walks"] },
    { id: 29, name: "Wayanad Package", duration: "4 Days / 3 Nights", price: "₹15,999", highlights: ["Waterfalls", "Wildlife Sanctuary", "Edakkal Caves", "Chembra Peak"] },
    { id: 30, name: "Kerala Complete Tour", duration: "8 Days / 7 Nights", price: "₹38,999", highlights: ["Munnar, Thekkady, Alleppey", "Houseboat", "All Sightseeing", "Complete Experience"] }
  ],
  goa: [
    { id: 31, name: "North Goa Package", duration: "4 Days / 3 Nights", price: "₹13,999", highlights: ["Baga Beach", "Calangute", "Anjuna", "Fort Aguada", "Water Sports"] },
    { id: 32, name: "South Goa Package", duration: "4 Days / 3 Nights", price: "₹12,999", highlights: ["Palolem Beach", "Colva Beach", "Butterfly Beach", "Church Visit"] },
    { id: 33, name: "Goa Honeymoon Package", duration: "5 Days / 4 Nights", price: "₹22,999", highlights: ["Beach Resort", "Candlelight Dinner", "Private Yacht", "Spa"] },
    { id: 34, name: "Goa Adventure Package", duration: "3 Days / 2 Nights", price: "₹14,999", highlights: ["Water Sports", "Scuba Diving", "Parasailing", "Jet Ski"] },
    { id: 35, name: "Goa Luxury Beach Package", duration: "6 Days / 5 Nights", price: "₹35,999", highlights: ["5-Star Resort", "Beach Activities", "Fine Dining", "Spa & Wellness"] }
  ],
  uttrakhand: [
    { id: 36, name: "Nainital Package", duration: "3 Days / 2 Nights", price: "₹10,999", highlights: ["Naini Lake", "Naina Devi Temple", "Mall Road", "Snow View Point"] },
    { id: 37, name: "Mussoorie Package", duration: "4 Days / 3 Nights", price: "₹12,999", highlights: ["Kempty Falls", "Gun Hill", "Camel's Back Road", "Mall Road"] },
    { id: 38, name: "Auli Package", duration: "4 Days / 3 Nights", price: "₹16,999", highlights: ["Skiing", "Ropeway", "Joshimath", "Snow Activities"] },
    { id: 39, name: "Kedarnath Yatra", duration: "5 Days / 4 Nights", price: "₹18,999", highlights: ["Kedarnath Temple", "Helicopter Option", "Gaurikund Trek"] },
    { id: 40, name: "Char Dham Yatra", duration: "10 Days / 9 Nights", price: "₹42,999", highlights: ["Yamunotri", "Gangotri", "Kedarnath", "Badrinath", "Complete Circuit"] }
  ]
};

export const testimonials = [
  {
    id: 1,
    name: "Rahul & Priya Sharma",
    location: "Mumbai",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHx0cmF2ZWwlMjB0ZWFtfGVufDB8fHx8MTc4MDIyOTI0NHww&ixlib=rb-4.1.0&q=85",
    rating: 5,
    review: "Our Kashmir honeymoon package was absolutely perfect! Pick My Trips took care of everything. Highly recommend!"
  },
  {
    id: 2,
    name: "Anjali Verma",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1508904635850-d986b19765d0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHw0fHx0cmF2ZWwlMjB0ZWFtfGVufDB8fHx8MTc4MDIyOTI0NHww&ixlib=rb-4.1.0&q=85",
    rating: 5,
    review: "The Leh Ladakh bike trip was a dream come true. Professional service and amazing support throughout!"
  },
  {
    id: 3,
    name: "Vikram Singh",
    location: "Bangalore",
    image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjB0ZWFtfGVufDB8fHx8MTc4MDIyOTI0NHww&ixlib=rb-4.1.0&q=85",
    rating: 5,
    review: "Best travel agency in India! Their Spiti Valley tour was well-organized and the team was very helpful."
  },
  {
    id: 4,
    name: "Neha & Amit Patel",
    location: "Ahmedabad",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHx0cmF2ZWwlMjB0ZWFtfGVufDB8fHx8MTc4MDIyOTI0NHww&ixlib=rb-4.1.0&q=85",
    rating: 5,
    review: "Kerala backwaters experience was magical! The houseboat stay was comfortable and food was delicious."
  }
];

export const stats = [
  { number: "5000+", label: "Happy Travelers" },
  { number: "100+", label: "Tour Packages" },
  { number: "10+", label: "Destinations" },
  { number: "24/7", label: "Support" }
];

export const whyChooseUs = [
  {
    icon: "BadgeCheck",
    title: "Best Price Guarantee",
    description: "We offer the most competitive prices with no hidden charges"
  },
  {
    icon: "Package",
    title: "Customized Packages",
    description: "Tailor-made travel experiences designed just for you"
  },
  {
    icon: "FileText",
    title: "Visa Assistance",
    description: "Complete visa support and documentation help"
  },
  {
    icon: "Users",
    title: "Experienced Team",
    description: "Professional travel experts with years of experience"
  },
  {
    icon: "Shield",
    title: "Safe Travel",
    description: "Your safety is our top priority during the journey"
  },
  {
    icon: "HeadphonesIcon",
    title: "24/7 Support",
    description: "Round-the-clock customer support for all your needs"
  }
];

export const visaServices = [
  {
    icon: "Plane",
    title: "Tourist Visa",
    description: "Complete assistance for tourist visa applications to all major countries",
    countries: ["USA", "UK", "Canada", "Australia", "Schengen", "Dubai"]
  },
  {
    icon: "Briefcase",
    title: "Business Visa",
    description: "Fast-track business visa services with documentation support",
    countries: ["USA", "UK", "Singapore", "Germany", "Japan", "China"]
  },
  {
    icon: "GraduationCap",
    title: "Student Visa",
    description: "Education visa assistance for studying abroad",
    countries: ["USA", "UK", "Canada", "Australia", "Germany", "New Zealand"]
  },
  {
    icon: "FileCheck",
    title: "Documentation",
    description: "Complete documentation help, form filling, and application tracking"
  }
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwyfHx0YWolMjBtYWhhbHxlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1548013146-72479768bada?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwzfHx0YWolMjBtYWhhbHxlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1551632811-561732d1e306?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjB0cmVra2luZ3xlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1568454537842-d933259bb258?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHw0fHxoaWtpbmclMjB0cmVra2luZ3xlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1619796696652-a29a854f21a0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwxfHxpbmRpYSUyMG1vdW50YWluc3xlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1607836046730-3317bd58a31b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwyfHxpbmRpYSUyMG1vdW50YWluc3xlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85"
];
