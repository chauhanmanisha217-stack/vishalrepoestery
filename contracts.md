# Pick My Trips - Backend Implementation Contracts

## Overview
This document outlines the backend implementation plan for seamless integration with the existing frontend.

## Current Frontend Mock Data Location
- **File**: `/app/frontend/src/mockData.js`
- **Data**: destinations, packages, testimonials, stats, whyChooseUs, visaServices, galleryImages

## MongoDB Models

### 1. Package Model
```javascript
{
  _id: ObjectId,
  destination: String (himachal, leh, spiti, kashmir, rajasthan, kerala, goa, uttrakhand),
  name: String,
  duration: String,
  price: String,
  highlights: [String],
  description: String,
  images: [String],
  active: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. Booking Model
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  packageId: ObjectId (ref: Package),
  destination: String,
  travelDate: Date,
  numberOfPeople: Number,
  specialRequests: String,
  status: String (pending, confirmed, cancelled),
  totalAmount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 3. Inquiry Model (Contact Form)
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  destination: String,
  travelDate: Date,
  message: String,
  status: String (new, contacted, closed),
  createdAt: Date,
  updatedAt: Date
}
```

### 4. Testimonial Model
```javascript
{
  _id: ObjectId,
  name: String,
  location: String,
  image: String,
  rating: Number (1-5),
  review: String,
  approved: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Backend API Endpoints

### Package Endpoints
- `GET /api/packages` - Get all active packages
- `GET /api/packages/:destination` - Get packages by destination (e.g., himachal, leh)
- `GET /api/package/:id` - Get single package details
- `POST /api/package` - Create package (Admin)
- `PUT /api/package/:id` - Update package (Admin)
- `DELETE /api/package/:id` - Delete package (Admin)

### Booking Endpoints
- `POST /api/booking` - Create new booking
- `GET /api/bookings` - Get all bookings (Admin)
- `GET /api/booking/:id` - Get booking details
- `PUT /api/booking/:id/status` - Update booking status (Admin)

### Inquiry Endpoints
- `POST /api/inquiry` - Submit contact form
- `GET /api/inquiries` - Get all inquiries (Admin)
- `GET /api/inquiry/:id` - Get single inquiry
- `PUT /api/inquiry/:id/status` - Update inquiry status (Admin)

### Testimonial Endpoints
- `GET /api/testimonials` - Get approved testimonials
- `POST /api/testimonial` - Create testimonial (Admin)
- `PUT /api/testimonial/:id` - Update testimonial (Admin)

### Destination Endpoints
- `GET /api/destinations` - Get all destinations with basic info

## Email Integration
- Send email on contact form submission to: info@pickmytrips.com
- Send confirmation email to user after inquiry submission
- Send booking confirmation email

## Data Seeding
Create seed script to populate database with mock data from mockData.js:
- 8 destinations
- 40 packages (5 per destination)
- 4 testimonials

## Frontend Integration Steps

### Files to Update:
1. **Contact.jsx** - Replace mock form submission with API call to `/api/inquiry`
2. **Home.jsx** - Fetch testimonials from `/api/testimonials`
3. **DestinationTemplate.jsx** - Fetch packages from `/api/packages/:destination`
4. **PackageCard.jsx** - Update to use real package data

### API Service File
Create `/app/frontend/src/services/api.js`:
```javascript
import axios from 'axios';

const API_BASE = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const fetchPackages = (destination) => axios.get(`${API_BASE}/packages/${destination}`);
export const fetchTestimonials = () => axios.get(`${API_BASE}/testimonials`);
export const submitInquiry = (data) => axios.post(`${API_BASE}/inquiry`, data);
export const createBooking = (data) => axios.post(`${API_BASE}/booking`, data);
```

## Implementation Order
1. Create MongoDB models
2. Create API endpoints
3. Create seed script and populate database
4. Test APIs using curl
5. Create frontend API service
6. Integrate frontend with backend
7. Remove/comment mock data usage
8. Test complete flow

## Environment Variables Needed
- MONGO_URL (already exists)
- SMTP_HOST (for email)
- SMTP_PORT
- SMTP_USER
- SMTP_PASSWORD
- EMAIL_FROM (info@pickmytrips.com)

## Success Criteria
- All packages load from database on destination pages
- Contact form submissions save to database
- Booking flow works end-to-end
- Testimonials load from database
- Email notifications work
- No console errors
- API responses are fast (<500ms)
