# Deployment Guide - Event Finder Application

This guide provides step-by-step instructions for deploying the Event Finder application to production.

## 📋 Pre-Deployment Checklist

- [ ] MongoDB Atlas account created
- [ ] Google Maps API key obtained
- [ ] Backend hosting service selected (Heroku, Railway, Render, etc.)
- [ ] Frontend hosting service selected (Netlify, Vercel, etc.)
- [ ] Domain name (optional)
- [ ] SSL certificate (usually provided by hosting services)

## 🗄️ Database Setup (MongoDB Atlas)

### 1. Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new cluster (M0 Free tier is sufficient for testing)

### 2. Configure Database Access

1. Go to **Database Access** → **Add New Database User**
2. Create a user with username and password
3. Set privileges to "Read and write to any database"
4. Save the credentials securely

### 3. Configure Network Access

1. Go to **Network Access** → **Add IP Address**
2. For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
3. For production: Add specific IP addresses of your hosting service

### 4. Get Connection String

1. Go to **Database** → **Connect** → **Connect your application**
2. Copy the connection string
3. Replace `<password>` with your database user password
4. Replace `<dbname>` with your database name (e.g., `event-finder`)

Example:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/event-finder?retryWrites=true&w=majority
```

## 🚀 Backend Deployment

### Option 1: Deploy to Heroku

#### 1. Install Heroku CLI

```bash
# Windows
choco install heroku-cli

# macOS
brew tap heroku/brew && brew install heroku

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

#### 2. Login to Heroku

```bash
heroku login
```

#### 3. Create Heroku App

```bash
cd backend
heroku create event-finder-api
```

#### 4. Set Environment Variables

```bash
heroku config:set MONGODB_URI="your_mongodb_atlas_connection_string"
heroku config:set JWT_SECRET="your_secure_jwt_secret_minimum_32_characters"
heroku config:set JWT_EXPIRE="7d"
heroku config:set NODE_ENV="production"
heroku config:set FRONTEND_URL="https://your-frontend-domain.netlify.app"
```

#### 5. Create Procfile

Create `backend/Procfile`:
```
web: node server.js
```

#### 6. Deploy

```bash
git init
git add .
git commit -m "Initial commit"
heroku git:remote -a event-finder-api
git push heroku main
```

#### 7. Verify Deployment

```bash
heroku logs --tail
heroku open
```

### Option 2: Deploy to Railway

#### 1. Install Railway CLI

```bash
npm install -g @railway/cli
```

#### 2. Login and Initialize

```bash
railway login
cd backend
railway init
```

#### 3. Set Environment Variables

```bash
railway variables set MONGODB_URI="your_mongodb_atlas_connection_string"
railway variables set JWT_SECRET="your_secure_jwt_secret"
railway variables set NODE_ENV="production"
railway variables set FRONTEND_URL="https://your-frontend-domain.netlify.app"
```

#### 4. Deploy

```bash
railway up
```

### Option 3: Deploy to Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **New** → **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Name**: event-finder-api
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Add environment variables in the dashboard
6. Click **Create Web Service**

## 🌐 Frontend Deployment

### Option 1: Deploy to Netlify

#### 1. Install Netlify CLI

```bash
npm install -g netlify-cli
```

#### 2. Build the Application

```bash
cd frontend

# Update .env for production
echo "REACT_APP_API_URL=https://your-backend-url.herokuapp.com/api" > .env.production
echo "REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key" >> .env.production
echo "REACT_APP_SOCKET_URL=https://your-backend-url.herokuapp.com" >> .env.production

npm run build
```

#### 3. Deploy to Netlify

```bash
netlify login
netlify init
netlify deploy --prod
```

Or use Netlify Dashboard:
1. Go to [Netlify](https://www.netlify.com/)
2. Click **Add new site** → **Deploy manually**
3. Drag and drop the `build` folder
4. Configure environment variables in **Site settings** → **Environment variables**

#### 4. Configure Redirects

Create `frontend/public/_redirects`:
```
/*    /index.html   200
```

This ensures React Router works correctly.

### Option 2: Deploy to Vercel

#### 1. Install Vercel CLI

```bash
npm install -g vercel
```

#### 2. Deploy

```bash
cd frontend
vercel login
vercel
```

Follow the prompts and set environment variables when asked.

Or use Vercel Dashboard:
1. Go to [Vercel](https://vercel.com/)
2. Import your GitHub repository
3. Configure environment variables
4. Deploy

## 🔐 Security Considerations

### 1. Environment Variables

Never commit `.env` files to version control. Use:
- Heroku Config Vars
- Netlify Environment Variables
- Vercel Environment Variables

### 2. JWT Secret

Generate a strong JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. CORS Configuration

Update `backend/server.js` CORS settings:
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

### 4. Rate Limiting

Already configured in `server.js`. Adjust as needed:
```javascript
const limiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
```

### 5. Google Maps API Key Restrictions

1. Go to Google Cloud Console
2. Navigate to **Credentials**
3. Edit your API key
4. Add **Application restrictions**:
   - HTTP referrers for frontend
   - IP addresses for backend
5. Add **API restrictions**:
   - Maps JavaScript API
   - Places API
   - Geocoding API

## 📊 Monitoring and Logging

### Backend Monitoring

#### Heroku Logs
```bash
heroku logs --tail --app event-finder-api
```

#### Add Logging Service (Optional)
- [Papertrail](https://www.papertrail.com/)
- [Loggly](https://www.loggly.com/)
- [LogDNA](https://www.logdna.com/)

### Frontend Monitoring

#### Add Error Tracking
- [Sentry](https://sentry.io/)
- [LogRocket](https://logrocket.com/)

Example Sentry integration:
```bash
npm install @sentry/react
```

```javascript
// frontend/src/index.js
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your_sentry_dsn",
  environment: process.env.NODE_ENV
});
```

## 🧪 Post-Deployment Testing

### 1. Health Check

```bash
curl https://your-backend-url.herokuapp.com/health
```

### 2. Test Authentication

```bash
# Register
curl -X POST https://your-backend-url.herokuapp.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
curl -X POST https://your-backend-url.herokuapp.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 3. Test Event Creation

```bash
curl -X POST https://your-backend-url.herokuapp.com/api/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Test Event",
    "description": "Test Description",
    "category": "technology",
    "date": "2024-12-31T18:00:00.000Z",
    "location": {
      "type": "Point",
      "coordinates": [-74.0060, 40.7128],
      "address": "New York, NY"
    }
  }'
```

### 4. Test Frontend

1. Visit your frontend URL
2. Test user registration and login
3. Enable location services
4. Create an event (as organizer)
5. View events on map
6. Join an event
7. Test real-time updates (open in two browsers)

## 🔄 Continuous Deployment

### GitHub Actions (Example)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "event-finder-api"
          heroku_email: "your-email@example.com"
          appdir: "backend"

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v1.2
        with:
          publish-dir: './frontend/build'
          production-branch: main
          github-token: ${{ secrets.GITHUB_TOKEN }}
          deploy-message: "Deploy from GitHub Actions"
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## 📈 Scaling Considerations

### Database Scaling
- Upgrade MongoDB Atlas tier as needed
- Enable database indexes (already configured)
- Consider read replicas for high traffic

### Backend Scaling
- Heroku: Upgrade dyno type
- Add more dynos for horizontal scaling
- Consider load balancer

### Frontend Scaling
- Netlify/Vercel handle scaling automatically
- Consider CDN for static assets

## 🆘 Troubleshooting

### Backend Not Starting
- Check Heroku logs: `heroku logs --tail`
- Verify environment variables
- Check MongoDB connection string

### Frontend API Calls Failing
- Verify CORS configuration
- Check `REACT_APP_API_URL` in environment variables
- Inspect browser console for errors

### Socket.IO Not Connecting
- Verify WebSocket support on hosting platform
- Check `REACT_APP_SOCKET_URL` configuration
- Enable WebSocket on Heroku: `heroku features:enable http-session-affinity`

### Google Maps Not Loading
- Verify API key is set correctly
- Check API restrictions in Google Cloud Console
- Ensure billing is enabled (required for Maps API)

## ✅ Deployment Checklist

- [ ] MongoDB Atlas cluster created and configured
- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] Environment variables set correctly
- [ ] Google Maps API working
- [ ] Socket.IO real-time updates working
- [ ] Authentication working
- [ ] Event CRUD operations working
- [ ] Location-based search working
- [ ] SSL/HTTPS enabled
- [ ] Error monitoring configured
- [ ] Backup strategy in place

## 🎉 Success!

Your Event Finder application is now deployed and ready for use!

**Backend URL**: https://your-backend-url.herokuapp.com
**Frontend URL**: https://your-frontend-url.netlify.app

Remember to monitor your application and keep dependencies updated regularly.
