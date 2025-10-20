# Testing Guide - Event Finder Application

This guide provides instructions for testing the Event Finder application locally before deployment.

## 🧪 Testing Prerequisites

- MongoDB running locally
- Backend server running on port 5000
- Frontend server running on port 3000
- Google Maps API key configured
- Test user accounts created

## 🔧 Setup for Testing

### 1. Start MongoDB

```bash
# Windows
mongod

# macOS/Linux
sudo systemctl start mongod

# Verify MongoDB is running
mongo --eval "db.version()"
```

### 2. Start Backend Server

```bash
cd backend
npm run dev
```

Expected output:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

### 3. Start Frontend Server

```bash
cd frontend
npm start
```

Browser should automatically open to `http://localhost:3000`

## 📝 Manual Testing Scenarios

### Test 1: User Registration

**Steps:**
1. Navigate to `http://localhost:3000/register`
2. Fill in the registration form:
   - Name: "Test User"
   - Email: "testuser@example.com"
   - Password: "password123"
   - Confirm Password: "password123"
   - Role: "User"
3. Click "Register"

**Expected Result:**
- User is registered successfully
- Redirected to home page
- User is logged in automatically
- Token stored in localStorage

**Verification:**
```bash
# Check MongoDB
mongo
use event-finder
db.users.find({ email: "testuser@example.com" })
```

### Test 2: User Login

**Steps:**
1. Navigate to `http://localhost:3000/login`
2. Enter credentials:
   - Email: "testuser@example.com"
   - Password: "password123"
3. Click "Login"

**Expected Result:**
- User is logged in successfully
- Redirected to home page
- User name appears in navbar
- JWT token stored in localStorage

### Test 3: Create Organizer Account

**Steps:**
1. Logout if logged in
2. Register a new account with role "Organizer"
   - Name: "Event Organizer"
   - Email: "organizer@example.com"
   - Password: "password123"
   - Role: "Organizer"

**Expected Result:**
- Organizer account created
- "Create Event" button visible in navbar

### Test 4: GPS Location Detection

**Steps:**
1. Login as any user
2. On the home page, click "Use My Location" button
3. Allow location access when browser prompts

**Expected Result:**
- Browser requests location permission
- User location detected
- Map centers on user location
- Blue marker appears at user location
- Filter shows "Showing events within Xkm of your location"

### Test 5: Create Event (As Organizer)

**Steps:**
1. Login as organizer
2. Click "Create Event" in navbar
3. Fill in the event form:
   - Title: "Tech Meetup 2024"
   - Description: "Annual technology meetup for developers"
   - Category: "Technology"
   - Price: 0 (Free)
   - Start Date: Select future date
   - Max Attendees: 50
4. In location picker:
   - Search for "New York, NY" or click on map
   - Verify marker appears
5. Add tags: "networking", "tech", "developers"
6. Click "Create Event"

**Expected Result:**
- Event created successfully
- Success notification appears
- Redirected to home page
- New event appears in event list
- Event marker appears on map (blue color for technology)

**Backend Verification:**
```bash
# Check event in database
mongo
use event-finder
db.events.find({ title: "Tech Meetup 2024" })
```

### Test 6: View Event Details

**Steps:**
1. From event list, click "View Details" on any event
2. Scroll through event details page

**Expected Result:**
- Event details page loads
- All information displayed correctly:
  - Title, description, category
  - Date and time
  - Location with map
  - Organizer name
  - Attendee count
  - Tags
- Map shows event location with marker
- "Join Event" button visible (if not organizer)

### Test 7: Join Event

**Steps:**
1. Login as regular user (not organizer)
2. View an event created by another user
3. Click "Join Event" button

**Expected Result:**
- Success notification: "Successfully joined the event!"
- Button changes to "Leave Event"
- Attendee count increases by 1
- Real-time update (if multiple browsers open)

**Backend Verification:**
```bash
# Check attendees array
mongo
use event-finder
db.events.findOne({ title: "Tech Meetup 2024" }, { attendees: 1 })
```

### Test 8: Leave Event

**Steps:**
1. As a user who joined an event
2. View the event details
3. Click "Leave Event" button

**Expected Result:**
- Info notification: "You have left the event"
- Button changes back to "Join Event"
- Attendee count decreases by 1

### Test 9: Filter Events by Category

**Steps:**
1. On home page, click "Filters" button
2. Select category "Technology"
3. Click "Apply Filters"

**Expected Result:**
- Only technology events displayed
- Map shows only technology event markers (blue)
- Event count updates

### Test 10: Location-Based Search

**Steps:**
1. Click "Use My Location"
2. Open filters
3. Set search radius to 5000 (5km)
4. Click "Apply Filters"

**Expected Result:**
- Only events within 5km radius displayed
- Map shows filtered events
- Distance-based sorting applied

### Test 11: Map Interaction

**Steps:**
1. Ensure map view is enabled (toggle in navbar)
2. Click on different event markers on the map

**Expected Result:**
- Info window opens showing event preview
- Event title, category chip, description preview
- Location and date displayed
- "View Details" button in info window
- Clicking button navigates to event details

### Test 12: Update Event (As Organizer)

**Steps:**
1. Login as organizer
2. View an event you created
3. Click "Edit Event" button
4. Modify event details (e.g., change title)
5. Save changes

**Expected Result:**
- Event updated successfully
- Changes reflected immediately
- Real-time update notification sent
- Other users see updated event

### Test 13: Delete Event (As Organizer)

**Steps:**
1. Login as organizer
2. View an event you created
3. Click "Delete Event" button
4. Confirm deletion in dialog

**Expected Result:**
- Confirmation dialog appears
- Event deleted successfully
- Redirected to home page
- Event removed from list and map
- Real-time deletion notification sent

### Test 14: Real-Time Updates

**Steps:**
1. Open application in two different browsers
2. Login as organizer in Browser 1
3. Login as user in Browser 2
4. In Browser 1, create a new event

**Expected Result:**
- Browser 2 receives real-time notification
- New event appears in Browser 2 without refresh
- Notification shows: "New event: [Event Title]"

### Test 15: Popular Events

**Steps:**
1. Create multiple events with different view counts
2. Have users join different events
3. Navigate to home page
4. Observe event ordering

**Expected Result:**
- Events with more views and attendees appear higher
- Popularity algorithm considers:
  - Views (30% weight)
  - Attendees (50% weight)
  - Rating (20% weight)

### Test 16: Category Statistics

**Steps:**
1. Open browser console
2. Make API call:
```javascript
fetch('http://localhost:5000/api/events/stats/category')
  .then(r => r.json())
  .then(console.log)
```

**Expected Result:**
- Returns statistics for each category:
  - Event count
  - Average price
  - Total attendees
  - Average rating

### Test 17: Pagination

**Steps:**
1. Create more than 10 events
2. Navigate to home page
3. Scroll to bottom

**Expected Result:**
- Pagination controls appear
- Shows "Page 1 of X"
- Clicking page numbers loads new events
- URL updates with page parameter

### Test 18: Event Full Scenario

**Steps:**
1. Create event with maxAttendees: 2
2. Have 2 users join the event
3. Try to join with a 3rd user

**Expected Result:**
- "Join Event" button disabled
- Shows "Event Full" on button
- Cannot join the event

### Test 19: Authentication Protection

**Steps:**
1. Logout
2. Try to access `http://localhost:3000/events/create`
3. Try to join an event

**Expected Result:**
- Redirected to login page
- Warning notification: "Please login to access this feature"

### Test 20: Mobile Responsiveness

**Steps:**
1. Open browser DevTools
2. Toggle device toolbar (mobile view)
3. Test various screen sizes:
   - iPhone SE (375px)
   - iPhone 12 Pro (390px)
   - iPad (768px)
   - Desktop (1920px)

**Expected Result:**
- Layout adapts to screen size
- Navigation menu responsive
- Event cards stack properly
- Map resizes appropriately
- Forms remain usable

## 🔍 API Testing with Postman/cURL

### Test Authentication Endpoints

#### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "API Test User",
    "email": "apitest@example.com",
    "password": "password123",
    "role": "organizer"
  }'
```

#### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "apitest@example.com",
    "password": "password123"
  }'
```

Save the token from response for subsequent requests.

#### Get Current User
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Test Event Endpoints

#### Create Event
```bash
curl -X POST http://localhost:5000/api/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "API Test Event",
    "description": "Testing event creation via API",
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
    "price": 0,
    "maxAttendees": 100,
    "tags": ["api", "test"]
  }'
```

#### Get All Events
```bash
curl -X GET "http://localhost:5000/api/events?category=technology&page=1&limit=10"
```

#### Get Events Near Location
```bash
curl -X GET "http://localhost:5000/api/events?longitude=-74.0060&latitude=40.7128&radius=10000"
```

#### Get Single Event
```bash
curl -X GET http://localhost:5000/api/events/EVENT_ID
```

#### Update Event
```bash
curl -X PUT http://localhost:5000/api/events/EVENT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Updated Event Title"
  }'
```

#### Delete Event
```bash
curl -X DELETE http://localhost:5000/api/events/EVENT_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Join Event
```bash
curl -X POST http://localhost:5000/api/events/EVENT_ID/join \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Leave Event
```bash
curl -X POST http://localhost:5000/api/events/EVENT_ID/leave \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Get Popular Events
```bash
curl -X GET "http://localhost:5000/api/events/popular?limit=5"
```

#### Get Category Statistics
```bash
curl -X GET http://localhost:5000/api/events/stats/category
```

## 🐛 Common Issues and Solutions

### Issue 1: MongoDB Connection Error
**Error:** `MongoNetworkError: failed to connect to server`

**Solution:**
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify MongoDB port (default: 27017)

### Issue 2: Google Maps Not Loading
**Error:** `Google Maps JavaScript API error: InvalidKeyMapError`

**Solution:**
- Verify API key in `frontend/.env`
- Enable required APIs in Google Cloud Console
- Check API key restrictions

### Issue 3: CORS Error
**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
- Verify `FRONTEND_URL` in backend `.env`
- Check CORS configuration in `server.js`
- Ensure frontend URL matches CORS origin

### Issue 4: JWT Token Invalid
**Error:** `Not authorized to access this route`

**Solution:**
- Check if token is expired
- Verify `JWT_SECRET` matches between requests
- Clear localStorage and login again

### Issue 5: Location Validation Error
**Error:** `Invalid coordinates`

**Solution:**
- Ensure coordinates are [longitude, latitude] (not reversed)
- Verify longitude: -180 to 180
- Verify latitude: -90 to 90

## ✅ Testing Checklist

### Authentication
- [ ] User registration works
- [ ] User login works
- [ ] JWT token stored correctly
- [ ] Protected routes require authentication
- [ ] Logout clears token

### Event Management
- [ ] Create event (organizer only)
- [ ] View event list
- [ ] View event details
- [ ] Update event (organizer only)
- [ ] Delete event (organizer only)
- [ ] Join event
- [ ] Leave event

### Location Features
- [ ] GPS location detection works
- [ ] Location picker shows map
- [ ] Address search works
- [ ] Click on map sets location
- [ ] Location-based filtering works
- [ ] Radius filter works

### Map Features
- [ ] Map loads correctly
- [ ] Event markers appear
- [ ] Marker colors match categories
- [ ] Info windows show event preview
- [ ] User location marker appears
- [ ] Map centers on user location

### Real-Time Features
- [ ] Socket.IO connects
- [ ] New event notifications
- [ ] Event update notifications
- [ ] Event deletion notifications
- [ ] Attendee updates

### UI/UX
- [ ] Color-coded categories work
- [ ] Filters apply correctly
- [ ] Pagination works
- [ ] Responsive design works
- [ ] Notifications appear
- [ ] Loading states show

### Data Validation
- [ ] Form validation works
- [ ] Location validation works
- [ ] Date validation (future dates only)
- [ ] Email format validation
- [ ] Password strength validation

## 📊 Performance Testing

### Load Testing (Optional)

Install Apache Bench:
```bash
# macOS
brew install httpd

# Ubuntu
sudo apt-get install apache2-utils
```

Test API endpoints:
```bash
# Test event listing endpoint
ab -n 1000 -c 10 http://localhost:5000/api/events

# Test with authentication
ab -n 1000 -c 10 -H "Authorization: Bearer YOUR_TOKEN" http://localhost:5000/api/events
```

**Expected Results:**
- Response time < 200ms for most requests
- No failed requests
- Consistent performance under load

## 🎯 Test Coverage Goals

- **Backend**: 80%+ code coverage
- **Frontend**: 70%+ code coverage
- **Integration**: All critical paths tested
- **E2E**: All user flows tested

## 📝 Test Report Template

After testing, document results:

```markdown
# Test Report - Event Finder Application

**Date:** [Date]
**Tester:** [Name]
**Environment:** Local Development

## Summary
- Total Tests: [Number]
- Passed: [Number]
- Failed: [Number]
- Blocked: [Number]

## Test Results

### Authentication (5/5 Passed)
✅ User Registration
✅ User Login
✅ Token Storage
✅ Protected Routes
✅ Logout

### Event Management (8/8 Passed)
✅ Create Event
✅ View Events
✅ Event Details
✅ Update Event
✅ Delete Event
✅ Join Event
✅ Leave Event
✅ Event Full Scenario

### Location Features (6/6 Passed)
✅ GPS Detection
✅ Location Picker
✅ Address Search
✅ Map Click
✅ Location Filtering
✅ Radius Filter

## Issues Found
1. [Issue description]
2. [Issue description]

## Recommendations
1. [Recommendation]
2. [Recommendation]
```

## 🚀 Ready for Deployment

Once all tests pass, proceed to the [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for production deployment instructions.
