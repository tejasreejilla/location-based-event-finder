# Event Finder - Location-Based Event Discovery Platform

A full-stack location-based event finder application built with React, Redux, Node.js, Express.js, MongoDB, and Google Maps API.

## 🚀 Features

### Backend Features
- **RESTful API** with Express.js
- **JWT Authentication** with role-based access control (User, Organizer, Admin)
- **MongoDB** with geospatial indexing for location-based queries
- **Custom Middleware** for location validation
- **Event Emitters** for real-time updates via Socket.IO
- **Aggregation Pipeline** for popular events and category statistics
- **Security Features**: Helmet, CORS, Rate Limiting
- **CRUD Operations** for events with full validation

### Frontend Features
- **React 18** with functional components and hooks
- **Redux Toolkit** for state management
- **Material-UI (MUI)** for modern, responsive UI
- **Google Maps Integration** with markers and info windows
- **GPS Tracking** for user location detection
- **Color-Coded Categories** for easy event identification
- **Real-Time Updates** via Socket.IO
- **Responsive Design** for mobile and desktop
- **Advanced Filtering** by category, location, and radius

### Event Management
- Create, read, update, and delete events
- Join/leave events with attendee tracking
- Maximum attendee limits
- Event categories: Music, Sports, Technology, Food, Art, Education, Business, Other
- Tags and pricing support
- View counts and popularity scoring
- Location-based search with configurable radius

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- Google Maps API Key
- npm or yarn

## 🛠️ Installation

### 1. Clone the Repository

```bash
cd event-finder
```

### 2. Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env
```

Edit `backend/.env` with your configuration:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/event-finder
JWT_SECRET=your_secure_jwt_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install

# Create .env file
cp .env.example .env
```

Edit `frontend/.env` with your configuration:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
REACT_APP_SOCKET_URL=http://localhost:5000
```

### 4. Get Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable these APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
4. Create credentials (API Key)
5. Add the API key to `frontend/.env`

## 🚀 Running the Application

### Start MongoDB

```bash
# Windows
mongod

# macOS/Linux
sudo systemctl start mongod
```

### Start Backend Server

```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:5000`

### Start Frontend Development Server

```bash
cd frontend
npm start
```

Frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
event-finder/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   └── eventController.js    # Event CRUD operations
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication
│   │   ├── errorHandler.js       # Global error handler
│   │   └── locationValidator.js  # Location validation
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Event.js              # Event schema with geospatial index
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   └── eventRoutes.js        # Event endpoints
│   ├── utils/
│   │   └── eventEmitter.js       # Real-time event notifications
│   ├── .env.example
│   ├── package.json
│   └── server.js                 # Entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── Events/
│   │   │   │   ├── EventCard.jsx
│   │   │   │   ├── EventDetail.jsx
│   │   │   │   ├── EventForm.jsx
│   │   │   │   ├── EventList.jsx
│   │   │   │   ├── EventMap.jsx
│   │   │   │   └── LocationPicker.jsx
│   │   │   └── Layout/
│   │   │       ├── Navbar.jsx
│   │   │       └── SnackbarNotification.jsx
│   │   ├── store/
│   │   │   ├── slices/
│   │   │   │   ├── authSlice.js   # Auth state management
│   │   │   │   ├── eventSlice.js  # Event state management
│   │   │   │   └── uiSlice.js     # UI state management
│   │   │   └── store.js           # Redux store configuration
│   │   ├── utils/
│   │   │   └── socket.js          # Socket.IO client
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/updatedetails` - Update user details (Protected)
- `PUT /api/auth/updatepassword` - Update password (Protected)

### Events
- `GET /api/events` - Get all events (with filters)
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (Organizer/Admin only)
- `PUT /api/events/:id` - Update event (Organizer/Admin only)
- `DELETE /api/events/:id` - Delete event (Organizer/Admin only)
- `POST /api/events/:id/join` - Join event (Protected)
- `POST /api/events/:id/leave` - Leave event (Protected)
- `GET /api/events/popular` - Get popular events
- `GET /api/events/stats/category` - Get category statistics

### Query Parameters for GET /api/events
- `category` - Filter by category
- `status` - Filter by status (upcoming, ongoing, completed, cancelled)
- `longitude` - User longitude for location-based search
- `latitude` - User latitude for location-based search
- `radius` - Search radius in meters (default: 10000)
- `sort` - Sort field (default: -date)
- `page` - Page number (default: 1)
- `limit` - Results per page (default: 10)

## 🎨 Category Color Coding

Events are color-coded by category:
- **Music**: Purple (#9C27B0)
- **Sports**: Deep Orange (#FF5722)
- **Technology**: Blue (#2196F3)
- **Food**: Orange (#FF9800)
- **Art**: Pink (#E91E63)
- **Education**: Green (#4CAF50)
- **Business**: Blue Grey (#607D8B)
- **Other**: Grey (#9E9E9E)

## 🔐 User Roles

1. **User**: Can view events, join/leave events
2. **Organizer**: Can create, update, delete own events
3. **Admin**: Full access to all events

## 🌐 Real-Time Features

The application uses Socket.IO for real-time updates:
- New event notifications
- Event updates
- Event deletions
- Attendee additions/removals

## 📊 MongoDB Indexing

The application uses MongoDB geospatial indexing for efficient location-based queries:

```javascript
// Event location index (2dsphere)
eventSchema.index({ location: '2dsphere' });

// Compound indexes for optimized queries
eventSchema.index({ category: 1, date: 1 });
eventSchema.index({ date: 1, status: 1 });
eventSchema.index({ views: -1 });
eventSchema.index({ 'rating.average': -1 });
```

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📦 Deployment

### Backend Deployment (Heroku Example)

```bash
cd backend
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set NODE_ENV=production
git push heroku main
```

### Frontend Deployment (Netlify/Vercel)

```bash
cd frontend
npm run build

# Deploy the build folder to Netlify or Vercel
```

### Environment Variables for Production
- Update `MONGODB_URI` to MongoDB Atlas connection string
- Use strong `JWT_SECRET`
- Set `NODE_ENV=production`
- Update `FRONTEND_URL` and `REACT_APP_API_URL` to production URLs

## 🔧 Development Workflow (Agile)

### Sprint 1: Backend Foundation ✅
- MongoDB schemas with geospatial indexing
- Authentication system
- Basic CRUD operations

### Sprint 2: Advanced Backend Features ✅
- Location validation middleware
- Event emitters for real-time updates
- Aggregation pipelines

### Sprint 3: Frontend Core ✅
- Redux state management
- Authentication UI
- Event listing and filtering

### Sprint 4: Maps Integration ✅
- Google Maps API integration
- GPS tracking
- Location picker

### Sprint 5: Polish & Deploy ✅
- MUI forms and styling
- Real-time updates via Socket.IO
- Testing and documentation

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod --version`
- Check connection string in `.env`
- Verify network connectivity

### Google Maps Not Loading
- Verify API key is correct
- Enable required APIs in Google Cloud Console
- Check browser console for errors

### Socket.IO Connection Failed
- Ensure backend server is running
- Check CORS configuration
- Verify `REACT_APP_SOCKET_URL` in frontend `.env`

## 📝 License

This project is licensed under the ISC License.

## 👥 Contributors

Developed as an Enterprise Application Development assignment demonstrating:
- Full-stack development
- Agile methodology
- Real-time features
- Location-based services
- Modern web technologies

## 🙏 Acknowledgments

- React and Redux teams
- Material-UI team
- Google Maps Platform
- MongoDB team
- Socket.IO team
