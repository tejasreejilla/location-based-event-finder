# MongoDB Atlas Setup Guide

## Your MongoDB Connection String

You have a MongoDB Atlas connection string. Here's how to set it up:

## 🔧 Setup Instructions

### Step 1: Create the .env file

In the `backend` folder, create a file named `.env` (not .env.example)

```bash
cd backend
# Windows PowerShell
New-Item .env

# Or create it manually in your editor
```

### Step 2: Add Your Configuration

Copy this into your `backend/.env` file:

```env
PORT=5000
MONGODB_URI=mongodb+srv://tejasreejilla:<db_password>@cluster0.6o99hfp.mongodb.net/event-finder?retryWrites=true&w=majority
JWT_SECRET=your_secure_random_jwt_secret_key_minimum_32_characters_long
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Step 3: Replace <db_password>

**IMPORTANT:** Replace `<db_password>` with your actual MongoDB Atlas password.

For example, if your password is `MyPass123`, the line should be:
```env
MONGODB_URI=mongodb+srv://tejasreejilla:MyPass123@cluster0.6o99hfp.mongodb.net/event-finder?retryWrites=true&w=majority
```

### Step 4: Generate a Strong JWT Secret

Run this command to generate a secure JWT secret:

```bash
# Windows PowerShell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Replace `your_secure_random_jwt_secret_key_minimum_32_characters_long` with the generated value.

## ⚠️ Important Notes

1. **Never commit the .env file** - It's already in .gitignore
2. **Use a strong password** - Ensure your MongoDB password is secure
3. **URL Encoding** - If your password contains special characters (@, :, /, etc.), you need to URL encode them:
   - `@` becomes `%40`
   - `:` becomes `%3A`
   - `/` becomes `%2F`
   - `#` becomes `%23`

## 🔍 Verify Connection

After setting up, test the connection:

```bash
cd backend
npm install
npm run dev
```

You should see:
```
MongoDB Connected: cluster0.6o99hfp.mongodb.net
Server running in development mode on port 5000
```

## 🚨 Troubleshooting

### Error: "Authentication failed"
- Double-check your password
- Ensure password is URL-encoded if it has special characters

### Error: "Network timeout"
- Check your internet connection
- Verify MongoDB Atlas network access settings
- Add your IP address to Atlas whitelist (or use 0.0.0.0/0 for testing)

### Error: "Database not found"
- The database `event-finder` will be created automatically when you insert the first document
- No action needed

## 📝 MongoDB Atlas Configuration

### Add Your IP to Whitelist

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Navigate to **Network Access**
3. Click **Add IP Address**
4. For development: Click **Allow Access from Anywhere** (0.0.0.0/0)
5. For production: Add specific IP addresses

### Create Database User (if needed)

If you need to create a new user:
1. Go to **Database Access**
2. Click **Add New Database User**
3. Username: `tejasreejilla` (already exists)
4. Password: Set a strong password
5. Database User Privileges: **Read and write to any database**

## ✅ Complete .env Example

Here's what your final `backend/.env` should look like:

```env
PORT=5000
MONGODB_URI=mongodb+srv://tejasreejilla:YourActualPassword@cluster0.6o99hfp.mongodb.net/event-finder?retryWrites=true&w=majority
JWT_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## 🎉 You're Ready!

Once configured, proceed with:
1. Installing dependencies: `npm install`
2. Starting the server: `npm run dev`
3. Testing the application

Your MongoDB Atlas database is now connected to your Event Finder application!
