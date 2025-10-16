# Backend Deployment Guide

## Deploy to Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" and select "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: todo-app-backend
   - **Environment**: Node
   - **Region**: Choose closest to you
   - **Branch**: main
   - **Root Directory**: backend
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

5. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: A secure random string
   - `NODE_ENV`: production

6. Click "Create Web Service"

Your backend will be deployed at: `https://todo-app-backend-xxxx.onrender.com`

## MongoDB Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist IP: 0.0.0.0/0 (allow from anywhere)
5. Get connection string and add to Render environment variables

## Important Notes

- Free tier may spin down after inactivity
- First request might be slow (cold start)
- Add CORS origin in production for your frontend URL
