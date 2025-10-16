# Todo App - Quick Start Guide

## 🎯 What You Need Before Starting

1. **Node.js** - Download from https://nodejs.org/ (v16 or higher)
2. **MongoDB Atlas Account** - Free at https://www.mongodb.com/cloud/atlas
3. **Code Editor** - VS Code recommended

## ⚡ Quick Setup (5 Minutes)

### Step 1: Setup MongoDB
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free
3. Create a new cluster (free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database password

### Step 2: Setup Backend
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Edit .env and add:
# MONGODB_URI=your_connection_string_from_step_1
# JWT_SECRET=mysecretkey123
# PORT=5000
# NODE_ENV=development

# Start the server
npm run dev
```

The backend should now be running on http://localhost:5000

### Step 3: Setup Frontend
```bash
# Open a NEW terminal
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file (optional for local dev)
copy .env.example .env

# Start the app
npm run dev
```

The frontend should now be running on http://localhost:3000

## 🎉 Test the App

1. Open http://localhost:3000
2. Click "Sign Up" to create an account
3. Enter your name, email, and password
4. You'll be redirected to the dashboard
5. Start adding todos!

## 🚀 Deployment Instructions

### Deploy Backend to Render
1. Push code to GitHub
2. Go to https://render.com
3. Create new "Web Service"
4. Connect GitHub repo
5. Settings:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
6. Add environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
7. Click "Create Web Service"
8. **Copy your backend URL** (e.g., https://yourapp.onrender.com)

### Deploy Frontend to Vercel
1. Install Vercel: `npm i -g vercel`
2. Navigate to frontend: `cd frontend`
3. Run: `vercel`
4. Follow prompts
5. In Vercel dashboard:
   - Go to Settings → Environment Variables
   - Add `VITE_API_URL` = `YOUR_RENDER_URL/api`
6. Run: `vercel --prod` to redeploy

## 📝 Your Submission

Include this in your submission:
- **Live Frontend URL**: Your Vercel URL
- **Live Backend URL**: Your Render URL
- **GitHub Repository**: (if you pushed to GitHub)
- **Test Account**: 
  - Email: demo@test.com
  - Password: demo123

## 🆘 Common Issues

**Backend won't start?**
- Check MongoDB connection string is correct
- Make sure all environment variables are set
- Check if port 5000 is available

**Frontend can't connect to backend?**
- Check VITE_API_URL in .env
- Make sure backend is running
- Check browser console for errors

**Deployment issues?**
- Verify all environment variables are set
- Check build logs for errors
- Make sure MongoDB allows connections from anywhere (0.0.0.0/0)

## 🎨 Features to Showcase

✅ User Authentication (Register/Login)
✅ Add, Edit, Delete Todos
✅ Mark todos as complete
✅ Priority levels (Low, Medium, High)
✅ Due dates
✅ Filter by status
✅ Responsive design
✅ Secure JWT authentication
✅ Modern UI with animations

Good luck with your submission! 🚀
