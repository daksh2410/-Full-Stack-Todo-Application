# 📋 SETUP INSTRUCTIONS - Todo App

## 🎯 Prerequisites Checklist

Before you begin, ensure you have:

- [ ] Node.js installed (v16 or higher) - Check with `node --version`
- [ ] npm installed - Check with `npm --version`
- [ ] MongoDB Atlas account (free tier is fine)
- [ ] A text editor (VS Code recommended)

## 🚀 Complete Setup Guide

### Part 1: MongoDB Database Setup (5 minutes)

1. **Create MongoDB Atlas Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Click "Try Free" and create account
   - Choose "Build a Database" → "Free" tier (M0)
   - Select your cloud provider and region
   - Click "Create Cluster"

2. **Setup Database Access**
   - Go to "Database Access" in left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create username and password (save these!)
   - Set privileges to "Read and write to any database"
   - Click "Add User"

3. **Setup Network Access**
   - Go to "Network Access" in left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

4. **Get Connection String**
   - Go to "Database" in left sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
   - Replace `<password>` with your actual password
   - Add database name: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/todo-app?retryWrites=true&w=majority`

### Part 2: Backend Setup

1. **Navigate to backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   This will install:
   - express (web framework)
   - mongoose (MongoDB ODM)
   - bcryptjs (password hashing)
   - jsonwebtoken (authentication)
   - cors (cross-origin requests)
   - dotenv (environment variables)

3. **Configure environment variables**
   - The `.env` file already exists
   - Open `backend/.env` in your editor
   - Update with your MongoDB connection string:
   
   ```env
   MONGODB_URI=your_mongodb_connection_string_here
   JWT_SECRET=mysupersecretkey123
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the backend server**
   ```bash
   npm run dev
   ```
   
   You should see:
   ```
   Server running in development mode on port 5000
   MongoDB Connected: cluster0.xxxxx.mongodb.net
   ```

   ✅ Backend is ready! Keep this terminal running.

### Part 3: Frontend Setup

1. **Open a NEW terminal** (keep backend running)

2. **Navigate to frontend folder**
   ```bash
   cd frontend
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```
   
   This will install:
   - react & react-dom (UI library)
   - react-router-dom (routing)
   - axios (HTTP client)
   - vite (build tool)

4. **Verify environment variables**
   - The `.env` file already exists with:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Start the frontend development server**
   ```bash
   npm run dev
   ```
   
   You should see:
   ```
   VITE v5.x.x  ready in xxx ms

   ➜  Local:   http://localhost:3000/
   ➜  press h to show help
   ```

   ✅ Frontend is ready!

### Part 4: Test the Application

1. **Open your browser**
   - Navigate to `http://localhost:3000`

2. **Create an account**
   - Click "Sign Up"
   - Enter:
     - Name: Your Name
     - Email: test@example.com
     - Password: test123
   - Click "Sign Up"

3. **Test features**
   - ✅ Add a new todo
   - ✅ Mark todo as complete
   - ✅ Set priority level
   - ✅ Add due date
   - ✅ Filter todos (All, Active, Completed)
   - ✅ Delete a todo
   - ✅ Logout and login again

## 🎨 Application Features

### Authentication
- **Secure Registration**: Password hashing with bcrypt
- **JWT Tokens**: 30-day expiration
- **Protected Routes**: Both frontend and backend
- **Persistent Sessions**: Using localStorage

### Todo Management
- **Create Todos**: Title, description, priority, due date
- **Update Todos**: Toggle completion status
- **Delete Todos**: With confirmation
- **Filter Todos**: All, Active, Completed, High Priority

### UI Features
- **Responsive Design**: Works on mobile and desktop
- **Modern UI**: Gradient backgrounds, smooth animations
- **Real-time Updates**: Instant UI feedback
- **Empty States**: Helpful messages when no todos
- **Visual Priority**: Color-coded priority badges

## 🚀 Deployment (For Submission)

### Option 1: Deploy Backend to Render

1. **Push code to GitHub** (if not already)
   ```bash
   git init
   git add .
   git commit -m "Todo app with authentication"
   git push origin main
   ```

2. **Go to Render**
   - Visit https://render.com
   - Sign up with GitHub
   - Click "New +" → "Web Service"
   - Select your repository
   - Configure:
     - Name: `todo-app-backend`
     - Root Directory: `backend`
     - Environment: `Node`
     - Build Command: `npm install`
     - Start Command: `npm start`
   - Add Environment Variables:
     - `MONGODB_URI`: Your connection string
     - `JWT_SECRET`: Your secret key
     - `NODE_ENV`: `production`
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - **Copy the URL**: `https://todo-app-backend-xxxx.onrender.com`

### Option 2: Deploy Frontend to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Navigate to frontend**
   ```bash
   cd frontend
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   - Login with GitHub
   - Follow prompts (accept defaults)
   - Wait for deployment

4. **Add environment variable**
   - Go to Vercel dashboard
   - Select project
   - Settings → Environment Variables
   - Add: `VITE_API_URL` = `https://your-render-url.onrender.com/api`
   - Redeploy: `vercel --prod`

5. **Get your live URL**
   - Example: `https://todo-app-xxxx.vercel.app`

### Option 3: Alternative - Netlify for Frontend

1. **Build the app**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to https://app.netlify.com
   - Drag and drop the `dist` folder
   - Or use CLI: `netlify deploy --prod --dir=dist`
   - Add environment variable in Site Settings

## 📝 Submission Checklist

Include in your submission:

- [ ] **Live Frontend URL**: `https://your-app.vercel.app`
- [ ] **Live Backend URL**: `https://your-backend.onrender.com`
- [ ] **GitHub Repository**: (if available)
- [ ] **README.md**: Already included with full documentation
- [ ] **Test Account**:
  ```
  Email: demo@test.com
  Password: demo123
  ```
  (Create this account on your live app)

## 🆘 Troubleshooting

### Backend Issues

**"MongoDB connection error"**
- Check your connection string is correct
- Verify password doesn't have special characters (or URL encode them)
- Ensure network access is set to 0.0.0.0/0
- Check database name is included in connection string

**"Port 5000 already in use"**
- Change PORT in `.env` to 5001
- Update frontend `.env` to point to new port

**"JWT error"**
- Ensure JWT_SECRET is set in `.env`
- Try a longer secret (minimum 32 characters)

### Frontend Issues

**"Network Error" or "Failed to fetch"**
- Check backend is running
- Verify VITE_API_URL in `.env`
- Check browser console for CORS errors
- Ensure backend is accessible at the URL

**"Cannot find module"**
- Delete `node_modules` folder
- Run `npm install` again
- Clear npm cache: `npm cache clean --force`

**Vite not starting**
- Check port 3000 is not in use
- Try: `npm run dev -- --port 3001`

### Deployment Issues

**Render: "Build failed"**
- Check Build Command is `npm install`
- Verify package.json exists in root directory
- Check Start Command is `npm start`

**Vercel: "404 on routes"**
- Ensure you're using React Router properly
- Check vercel.json configuration
- Verify environment variables are set

**MongoDB connection fails in production**
- Whitelist IP 0.0.0.0/0 in MongoDB Atlas
- Check connection string has correct password
- Ensure database name is in connection string

## 🎉 Success Indicators

Your app is working correctly if:

✅ Backend shows "MongoDB Connected" on startup
✅ Frontend loads without console errors
✅ Can register a new user
✅ Can login with created user
✅ Can create, view, update, and delete todos
✅ Todos persist after page refresh
✅ Logout works and redirects to login
✅ Filters work correctly
✅ Responsive on mobile devices

## 📚 API Documentation

### Auth Endpoints
```
POST /api/auth/register
Body: { name, email, password }
Response: { _id, name, email, token }

POST /api/auth/login
Body: { email, password }
Response: { _id, name, email, token }
```

### Todo Endpoints (Protected - requires token)
```
GET /api/todos
Response: [{ _id, title, description, completed, priority, dueDate }]

POST /api/todos
Body: { title, description, priority, dueDate }
Response: { _id, title, ... }

PATCH /api/todos/:id/toggle
Response: { _id, title, ..., completed: true/false }

DELETE /api/todos/:id
Response: { message: "Todo removed", id }
```

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Atlas Tutorial](https://www.mongodb.com/docs/atlas/getting-started)
- [JWT Introduction](https://jwt.io/introduction)

## 💡 Tips for Demo

1. **Create sample data**: Add varied todos before showing
2. **Show authentication**: Logout and login to demonstrate security
3. **Test filters**: Show all filter options working
4. **Mobile responsive**: Resize browser to show responsive design
5. **Error handling**: Try logging in with wrong credentials

---

**Need help?** Check the README.md for detailed documentation or open an issue on GitHub.

**Good luck with your submission! 🚀**
