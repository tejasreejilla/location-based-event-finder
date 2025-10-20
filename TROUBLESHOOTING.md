# Troubleshooting Guide - Event Finder

## 🔴 MongoDB Authentication Failed

### Error Message:
```
Error: bad auth : authentication failed
```

### ✅ Solutions:

#### Solution 1: Check Your Password
1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Navigate to **Database Access**
3. Find your user `tejasreejilla`
4. Click **Edit** → **Edit Password**
5. Set a new password (write it down!)
6. Update `backend/.env` with the correct password

#### Solution 2: URL Encode Special Characters
If your password contains special characters, you MUST URL encode them:

**Special Characters to Encode:**
- `@` → `%40`
- `:` → `%3A`
- `/` → `%2F`
- `?` → `%3F`
- `#` → `%23`
- `[` → `%5B`
- `]` → `%5D`
- `%` → `%25`
- `&` → `%26`
- `=` → `%3D`

**Example:**
- Password: `MyP@ss:123`
- Encoded: `MyP%40ss%3A123`
- Full URI: `mongodb+srv://tejasreejilla:MyP%40ss%3A123@cluster0.6o99hfp.mongodb.net/event-finder`

#### Solution 3: Use a Simple Password (For Testing)
1. Go to MongoDB Atlas → Database Access
2. Edit user `tejasreejilla`
3. Set a simple password like: `Test1234` (no special characters)
4. Update your `.env`:
```env
MONGODB_URI=mongodb+srv://tejasreejilla:Test1234@cluster0.6o99hfp.mongodb.net/event-finder?retryWrites=true&w=majority
```

#### Solution 4: Create New Database User
1. Go to MongoDB Atlas → **Database Access**
2. Click **Add New Database User**
3. Choose **Password** authentication
4. Username: `eventfinder`
5. Password: `Test1234` (or generate one)
6. Database User Privileges: **Read and write to any database**
7. Click **Add User**
8. Update your `.env`:
```env
MONGODB_URI=mongodb+srv://eventfinder:Test1234@cluster0.6o99hfp.mongodb.net/event-finder?retryWrites=true&w=majority
```

#### Solution 5: Check Network Access
1. Go to MongoDB Atlas → **Network Access**
2. Click **Add IP Address**
3. Click **Allow Access from Anywhere** (0.0.0.0/0)
4. Click **Confirm**
5. Wait 1-2 minutes for changes to propagate

---

## 🔧 Quick Fix Steps

### Step 1: Get Your Password Right
Open `backend/.env` and verify the MONGODB_URI line.

**Current format:**
```env
MONGODB_URI=mongodb+srv://tejasreejilla:<db_password>@cluster0.6o99hfp.mongodb.net/event-finder
```

**Should be:**
```env
MONGODB_URI=mongodb+srv://tejasreejilla:YOUR_ACTUAL_PASSWORD@cluster0.6o99hfp.mongodb.net/event-finder?retryWrites=true&w=majority
```

### Step 2: Test Connection
After updating `.env`, save the file. Nodemon will automatically restart.

You should see:
```
MongoDB Connected: cluster0.6o99hfp.mongodb.net
Server running in development mode on port 5000
```

---

## 🛠️ Other Common Issues

### Issue: Port Already in Use
**Error:** `Port 5000 is already in use`

**Solution:**
```bash
# Option 1: Change port in backend/.env
PORT=5001

# Option 2: Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

### Issue: Module Not Found
**Error:** `Cannot find module 'express'`

**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Issue: nodemon not found
**Error:** `'nodemon' is not recognized`

**Solution:**
```bash
# Install nodemon globally
npm install -g nodemon

# Or use npm start instead
npm start
```

---

## 📋 Verification Checklist

Before running the app, verify:

- [ ] `backend/.env` file exists
- [ ] MongoDB password is correct in `.env`
- [ ] Special characters in password are URL encoded
- [ ] Network access is configured in MongoDB Atlas
- [ ] Database user has correct permissions
- [ ] Port 5000 is available
- [ ] Node modules are installed (`npm install`)

---

## 🔍 Debug Your Connection String

### Test Your Connection String Format:

**Correct Format:**
```
mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/DATABASE?retryWrites=true&w=majority
```

**Your Connection String Should Look Like:**
```
mongodb+srv://tejasreejilla:YourPassword@cluster0.6o99hfp.mongodb.net/event-finder?retryWrites=true&w=majority
```

**Common Mistakes:**
- ❌ `<db_password>` not replaced
- ❌ Missing database name after `.net/`
- ❌ Special characters not encoded
- ❌ Extra spaces in the connection string
- ❌ Missing `?retryWrites=true&w=majority`

---

## 🆘 Still Not Working?

### Option 1: Use MongoDB Compass to Test
1. Download [MongoDB Compass](https://www.mongodb.com/try/download/compass)
2. Paste your connection string
3. If it connects in Compass, the issue is in your `.env` file
4. If it doesn't connect, the issue is with MongoDB Atlas configuration

### Option 2: Check MongoDB Atlas Status
1. Go to your cluster in MongoDB Atlas
2. Ensure cluster is running (not paused)
3. Check if there are any alerts

### Option 3: Contact Support
If nothing works:
1. Take a screenshot of your MongoDB Atlas Database Access page
2. Take a screenshot of your Network Access page
3. Share the error message (without sensitive info)

---

## ✅ Success Indicators

When everything is working, you'll see:

**Terminal Output:**
```
[nodemon] starting `node server.js`
Server running in development mode on port 5000
MongoDB Connected: cluster0.6o99hfp.mongodb.net
```

**No Errors!** 🎉

---

## 💡 Pro Tips

1. **Use Simple Passwords for Development**
   - Avoid special characters during testing
   - Use strong passwords only in production

2. **Keep MongoDB Atlas Tab Open**
   - Monitor connections in real-time
   - Check for any alerts or issues

3. **Use Environment Variables**
   - Never commit `.env` files
   - Keep passwords secure

4. **Test Connection First**
   - Use MongoDB Compass to verify credentials
   - Then use in your application

---

Need more help? Check the other documentation files or create an issue!
