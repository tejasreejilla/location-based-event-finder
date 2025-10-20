# How to Run Event Finder Application

## 🚀 Step-by-Step Guide

### Prerequisites Check
Before starting, ensure you have:
- ✅ Node.js installed (v14 or higher) - Check with: `node --version`
- ✅ npm installed - Check with: `npm --version`
- ✅ MongoDB Atlas connection string ready

---

## 📝 Step 1: Setup Backend Environment

### 1.1 Create .env file
Navigate to the backend folder and create a `.env` file:

```bash
cd backend
```

Create a file named `.env` (you can use VS Code or any text editor)

### 1.2 Add Configuration
Copy this into `backend/.env` and replace with your actual values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://tejasreejilla:YOUR_ACTUAL_PASSWORD@cluster0.6o99hfp.mongodb.net/event-finder?retryWrites=true&w=majority
JWT_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Important:** Replace `YOUR_ACTUAL_PASSWORD` with your MongoDB password!

---

## 📝 Step 2: Setup Frontend Environment

### 2.1 Create .env file
Navigate to the frontend folder:

```bash
cd ../frontend
```

Create a file named `.env`

### 2.2 Add Configuration
Copy this into `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
REACT_APP_SOCKET_URL=http://localhost:5000
```

**Note:** You'll need a Google Maps API key. See instructions below if you don't have one.

---

## 🔧 Step 3: Install Dependencies

### 3.1 Install Backend Dependencies
```bash
cd backend
npm install
```

This will install all backend packages (Express, MongoDB, Socket.IO, etc.)

### 3.2 Install Frontend Dependencies
Open a **NEW terminal** and run:
```bash
cd frontend
npm install
```

This will install all frontend packages (React, Redux, Material-UI, etc.)

---

## ▶️ Step 4: Run the Application

You need **TWO terminals** running simultaneously:

### Terminal 1: Start Backend Server
```bash
cd backend
npm run dev
```

**Expected Output:**
```
Server running in development mode on port 5000
MongoDB Connected: cluster0.6o99hfp.mongodb.net
```

✅ Backend is running on: http://localhost:5000

### Terminal 2: Start Frontend
```bash
cd frontend
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view event-finder-frontend in the browser.
Local: http://localhost:3000
```

✅ Frontend will automatically open in your browser at: http://localhost:3000

---

## 🎉 You're Done!

The application should now be running:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/health

---

## 🗺️ Getting Google Maps API Key (Optional but Recommended)

### Quick Steps:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select existing)
3. Enable these APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
4. Go to **Credentials** → **Create Credentials** → **API Key**
5. Copy the API key
6. Add it to `frontend/.env`:
   ```env
   REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyC...your_key_here
   ```
7. Restart the frontend: `npm start`

**Without Google Maps API:** The app will still work, but map features won't be available.

---

## 🧪 Test the Application

### 1. Register a User
1. Click **"Register"** in the navbar
2. Fill in details:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
   - Role: **Organizer** (to create events)
3. Click Register

### 2. Create an Event
1. After login, click **"Create Event"**
2. Fill in event details
3. Click on the map to select location (or search for an address)
4. Click **"Create Event"**

### 3. View Events
1. Go to home page
2. Click **"Use My Location"** to enable GPS
3. See events on the map and in the list

---

## 🐛 Troubleshooting

### Backend won't start?

**Error: "Cannot connect to MongoDB"**
```bash
# Check your .env file
# Ensure MONGODB_URI is correct
# Verify MongoDB Atlas network access allows your IP
```

**Error: "Port 5000 already in use"**
```bash
# Change PORT in backend/.env to 5001
PORT=5001

# Also update frontend/.env
REACT_APP_API_URL=http://localhost:5001/api
REACT_APP_SOCKET_URL=http://localhost:5001
```

### Frontend won't start?

**Error: "Port 3000 already in use"**
```bash
# Press 'Y' when asked to run on another port
# Or kill the process using port 3000
```

**Error: "Module not found"**
```bash
# Delete node_modules and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Google Maps not showing?

1. Check if API key is in `frontend/.env`
2. Ensure APIs are enabled in Google Cloud Console
3. Check browser console for errors
4. Restart frontend after adding API key

---

## 📊 Quick Command Reference

### Backend Commands
```bash
cd backend
npm install          # Install dependencies
npm run dev         # Start development server
npm start           # Start production server
```

### Frontend Commands
```bash
cd frontend
npm install          # Install dependencies
npm start           # Start development server
npm run build       # Build for production
```

### Both at Once (Optional)
You can use a tool like `concurrently` to run both:
```bash
# Install globally
npm install -g concurrently

# From root folder
concurrently "cd backend && npm run dev" "cd frontend && npm start"
```

---

## 🎯 What to Do Next

1. ✅ Register as an Organizer
2. ✅ Create your first event
3. ✅ Test location features
4. ✅ Try joining events with a second user account
5. ✅ Explore the map view

---

## 📞 Need Help?

- Check `README.md` for detailed documentation
- See `TESTING_GUIDE.md` for testing scenarios
- Review `MONGODB_SETUP.md` for database configuration
- Check `TROUBLESHOOTING.md` for common issues

---

## 🔥 Pro Tips

1. **Keep both terminals open** while developing
2. **Use VS Code** for easy terminal management
3. **Enable auto-save** in your editor
4. **Check browser console** for frontend errors
5. **Check terminal** for backend errors

Happy coding! 🚀
