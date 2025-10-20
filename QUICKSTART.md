# Quick Start Guide - Event Finder Application

Get the Event Finder application running in 5 minutes!

## ⚡ Prerequisites

- Node.js (v14+)
- MongoDB (v4.4+)
- Google Maps API Key

## 🚀 Quick Setup

### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend (in new terminal)
cd frontend
npm install
```

### 2. Configure Environment Variables

**Backend (.env):**
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/event-finder
JWT_SECRET=your_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env):**
```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
REACT_APP_SOCKET_URL=http://localhost:5000
```

### 3. Start MongoDB

```bash
# Windows
mongod

# macOS/Linux
sudo systemctl start mongod
```

### 4. Start Backend Server

```bash
cd backend
npm run dev
```

Server runs on: http://localhost:5000

### 5. Start Frontend

```bash
cd frontend
npm start
```

App opens at: http://localhost:3000

## 🎉 You're Ready!

1. Register as an **Organizer** to create events
2. Click **"Use My Location"** to enable GPS
3. Create your first event
4. View events on the map

## 📚 Next Steps

- Read [README.md](./README.md) for full documentation
- Check [TESTING_GUIDE.md](./TESTING_GUIDE.md) for testing instructions
- See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for production deployment

## 🐛 Troubleshooting

**MongoDB not connecting?**
- Ensure MongoDB is running: `mongod --version`

**Google Maps not loading?**
- Get API key from [Google Cloud Console](https://console.cloud.google.com/)
- Enable Maps JavaScript API, Places API, and Geocoding API

**Port already in use?**
- Change PORT in backend `.env`
- Change port in frontend `.env` REACT_APP_API_URL

## 🎯 Test Accounts

Create these accounts for testing:

1. **Organizer Account**
   - Email: organizer@test.com
   - Password: password123
   - Role: Organizer

2. **User Account**
   - Email: user@test.com
   - Password: password123
   - Role: User

Enjoy building with Event Finder! 🚀
