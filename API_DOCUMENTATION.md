# API Documentation - Event Finder

Base URL: `http://localhost:5000/api`

## 📋 Table of Contents
- [Authentication](#authentication)
- [Events](#events)
- [Response Format](#response-format)
- [Error Codes](#error-codes)

## 🔐 Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

### Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Login User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Get Current User
**GET** `/auth/me` 🔒

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "favoriteEvents": []
  }
}
```

## 🎉 Events

### Get All Events
**GET** `/events`

**Query Parameters:**
- `category` (string): Filter by category
- `status` (string): Filter by status (upcoming, ongoing, completed, cancelled)
- `longitude` (number): User longitude for location-based search
- `latitude` (number): User latitude for location-based search
- `radius` (number): Search radius in meters (default: 10000)
- `sort` (string): Sort field (default: -date)
- `page` (number): Page number (default: 1)
- `limit` (number): Results per page (default: 10)

**Example:**
```
GET /events?category=technology&longitude=-74.0060&latitude=40.7128&radius=5000&page=1&limit=10
```

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 10,
  "total": 45,
  "page": 1,
  "pages": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Tech Meetup 2024",
      "description": "Annual technology meetup",
      "category": "technology",
      "location": {
        "type": "Point",
        "coordinates": [-74.0060, 40.7128],
        "address": "New York, NY, USA"
      },
      "date": "2024-12-31T18:00:00.000Z",
      "organizer": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Event Organizer",
        "email": "organizer@example.com"
      },
      "attendees": [],
      "maxAttendees": 50,
      "price": 0,
      "views": 10,
      "status": "upcoming"
    }
  ]
}
```

### Get Single Event
**GET** `/events/:id`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Tech Meetup 2024",
    "description": "Annual technology meetup for developers",
    "category": "technology",
    "location": {
      "type": "Point",
      "coordinates": [-74.0060, 40.7128],
      "address": "New York, NY, USA",
      "city": "New York",
      "state": "NY",
      "country": "USA"
    },
    "date": "2024-12-31T18:00:00.000Z",
    "organizer": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Event Organizer",
      "email": "organizer@example.com"
    },
    "attendees": [],
    "maxAttendees": 50,
    "price": 0,
    "tags": ["networking", "tech"],
    "views": 11,
    "status": "upcoming"
  }
}
```

### Create Event
**POST** `/events` 🔒 (Organizer/Admin only)

**Request Body:**
```json
{
  "title": "Tech Meetup 2024",
  "description": "Annual technology meetup",
  "category": "technology",
  "date": "2024-12-31T18:00:00.000Z",
  "location": {
    "type": "Point",
    "coordinates": [-74.0060, 40.7128],
    "address": "New York, NY, USA",
    "city": "New York",
    "state": "NY",
    "country": "USA"
  },
  "maxAttendees": 50,
  "price": 0,
  "tags": ["networking", "tech"]
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Tech Meetup 2024",
    ...
  }
}
```

### Update Event
**PUT** `/events/:id` 🔒 (Organizer/Admin only)

**Request Body:**
```json
{
  "title": "Updated Event Title",
  "description": "Updated description"
}
```

**Response:** `200 OK`

### Delete Event
**DELETE** `/events/:id` 🔒 (Organizer/Admin only)

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {}
}
```

### Join Event
**POST** `/events/:id/join` 🔒

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "attendees": ["507f1f77bcf86cd799439013"],
    ...
  }
}
```

### Leave Event
**POST** `/events/:id/leave` 🔒

**Response:** `200 OK`

### Get Popular Events
**GET** `/events/popular`

**Query Parameters:**
- `limit` (number): Number of events to return (default: 10)

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

### Get Category Statistics
**GET** `/events/stats/category`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "technology",
      "count": 25,
      "avgPrice": 15.50,
      "totalAttendees": 450,
      "avgRating": 4.5
    }
  ]
}
```

## 📊 Response Format

### Success Response
```json
{
  "success": true,
  "data": {},
  "count": 10,
  "total": 100,
  "page": 1,
  "pages": 10
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message here"
}
```

## ⚠️ Error Codes

| Code | Description |
|------|-------------|
| 400  | Bad Request - Invalid input |
| 401  | Unauthorized - Invalid/missing token |
| 403  | Forbidden - Insufficient permissions |
| 404  | Not Found - Resource doesn't exist |
| 500  | Internal Server Error |

## 🔒 Protected Routes Legend
- 🔒 Requires authentication
- No icon = Public access

## 📝 Notes

- All dates are in ISO 8601 format
- Coordinates are [longitude, latitude]
- Radius is in meters
- Categories: music, sports, technology, food, art, education, business, other
