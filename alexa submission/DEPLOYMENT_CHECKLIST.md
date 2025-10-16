# 🚀 Deployment Checklist

## Before Deployment

### ✅ Pre-deployment Verification

- [ ] Both backend and frontend work locally
- [ ] Can register a new user
- [ ] Can login successfully
- [ ] Can create, read, update, delete todos
- [ ] All filters work correctly
- [ ] No console errors in browser
- [ ] MongoDB connection is stable

## Step 1: Setup MongoDB Atlas (If not done)

- [ ] MongoDB Atlas cluster created
- [ ] Database user created with password
- [ ] Network access set to 0.0.0.0/0 (allow from anywhere)
- [ ] Connection string obtained and tested

## Step 2: Deploy Backend to Render

### Account Setup
- [ ] Create account at https://render.com
- [ ] Connect GitHub account (optional but recommended)

### Push to GitHub (Recommended)
```bash
git init
git add .
git commit -m "Initial commit - Todo app"
git remote add origin <your-repo-url>
git push -u origin main
```

### Deploy on Render
- [ ] Go to Render Dashboard
- [ ] Click "New +" → "Web Service"
- [ ] Select repository (or use public Git URL)
- [ ] Configure settings:
  - **Name**: `todo-app-backend`
  - **Environment**: `Node`
  - **Region**: Choose closest to you
  - **Branch**: `main`
  - **Root Directory**: `backend`
  - **Build Command**: `npm install`
  - **Start Command**: `npm start`

### Environment Variables on Render
- [ ] Click "Advanced" → "Add Environment Variable"
- [ ] Add the following:
  ```
  MONGODB_URI = <your-mongodb-connection-string>
  JWT_SECRET = <your-secret-key-min-32-chars>
  NODE_ENV = production
  PORT = 5000
  ```
- [ ] Click "Create Web Service"
- [ ] Wait for deployment (5-10 minutes for first deploy)
- [ ] Check logs for "MongoDB Connected"
- [ ] Test API: `https://your-backend.onrender.com/`
- [ ] Should see: `{"message": "Todo API is running!"}`

### Save Backend URL
```
Backend URL: https://your-app-name.onrender.com
```
**Important**: Save this URL! You'll need it for frontend deployment.

## Step 3: Deploy Frontend to Vercel

### Install Vercel CLI
```bash
npm install -g vercel
```

### Navigate to Frontend
```bash
cd frontend
```

### Deploy to Vercel
```bash
vercel login
vercel
```

Follow the prompts:
- [ ] "Set up and deploy": **Y**
- [ ] "Which scope": Select your account
- [ ] "Link to existing project": **N**
- [ ] "What's your project's name": `todo-app`
- [ ] "In which directory is your code located": `./`
- [ ] "Want to override settings": **N**

### Add Environment Variable
- [ ] Go to https://vercel.com/dashboard
- [ ] Select your project
- [ ] Go to "Settings" → "Environment Variables"
- [ ] Add:
  - **Key**: `VITE_API_URL`
  - **Value**: `https://your-backend.onrender.com/api`
  - **Environments**: Production, Preview, Development
- [ ] Click "Save"

### Redeploy with Environment Variable
```bash
vercel --prod
```

### Save Frontend URL
```
Frontend URL: https://todo-app-xxxx.vercel.app
```

## Alternative: Deploy Frontend to Netlify

### Using Netlify Drop
- [ ] Build the app: `npm run build`
- [ ] Go to https://app.netlify.com/drop
- [ ] Drag and drop the `dist` folder
- [ ] Site is live!
- [ ] Go to "Site settings" → "Environment variables"
- [ ] Add: `VITE_API_URL` = `https://your-backend.onrender.com/api`
- [ ] Trigger redeploy from "Deploys" tab

### Using Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

## Step 4: Test Your Deployed App

### Backend Tests
- [ ] Visit: `https://your-backend.onrender.com`
- [ ] Should show: "Todo API is running!"
- [ ] Check Render logs for errors
- [ ] MongoDB connection working

### Frontend Tests
- [ ] Visit: `https://your-frontend.vercel.app`
- [ ] Register a new user
- [ ] Login with the user
- [ ] Create a todo
- [ ] Mark todo as complete
- [ ] Delete a todo
- [ ] Try all filters
- [ ] Logout and login again
- [ ] Check browser console for errors

### Test on Mobile
- [ ] Open on phone browser
- [ ] Test all features
- [ ] Check responsive design
- [ ] Verify touch interactions work

## Step 5: Create Demo Account

For submission, create a demo account:
- [ ] Register: `demo@test.com` / `demo123`
- [ ] Add 5-10 sample todos with:
  - [ ] Mix of completed and active
  - [ ] Different priority levels
  - [ ] Some with due dates
  - [ ] Varied descriptions

## Step 6: Final Checks

### Functionality
- [ ] User registration works
- [ ] User login works
- [ ] Todos CRUD operations work
- [ ] Filtering works
- [ ] Priority badges display
- [ ] Due dates show correctly
- [ ] Stats update correctly
- [ ] Logout works

### Performance
- [ ] Pages load in < 3 seconds
- [ ] No console errors
- [ ] No network errors (check Network tab)
- [ ] Smooth animations

### Security
- [ ] Can't access dashboard without login
- [ ] Users see only their own todos
- [ ] Tokens expire correctly
- [ ] Passwords are not visible

### Mobile
- [ ] Layout is responsive
- [ ] Text is readable
- [ ] Buttons are clickable
- [ ] Forms work correctly

## Step 7: Prepare Submission

### Required Information
```
Project Name: Full-Stack Todo Application

Live Frontend URL: https://your-app.vercel.app

Live Backend URL: https://your-backend.onrender.com

GitHub Repository: https://github.com/username/todo-app (optional)

Demo Credentials:
Email: demo@test.com
Password: demo123

Technologies Used:
- Frontend: React, React Router, Axios, Vite
- Backend: Node.js, Express, MongoDB, JWT
- Database: MongoDB Atlas
- Deployment: Render (backend), Vercel (frontend)

Features Implemented:
✅ User Authentication (JWT)
✅ CRUD Operations
✅ Priority Levels
✅ Due Dates
✅ Task Filtering
✅ Responsive Design
✅ Real-time Updates
✅ Deployed and Live
```

### Documentation Checklist
- [ ] README.md (included)
- [ ] QUICKSTART.md (included)
- [ ] SETUP_INSTRUCTIONS.md (included)
- [ ] PROJECT_SUMMARY.md (included)
- [ ] All files have proper comments

## Common Deployment Issues & Solutions

### Backend Issues

**Issue**: Build fails on Render
- **Solution**: Check package.json exists in backend folder
- **Solution**: Ensure all dependencies are in `dependencies`, not `devDependencies` (except nodemon)

**Issue**: MongoDB connection fails
- **Solution**: Check connection string format
- **Solution**: Ensure 0.0.0.0/0 is whitelisted
- **Solution**: Verify username/password are correct

**Issue**: Backend URL returns 404
- **Solution**: Check Start Command is `npm start`
- **Solution**: Verify server.js is in root of backend folder

### Frontend Issues

**Issue**: Environment variables not working
- **Solution**: Must start with `VITE_` prefix
- **Solution**: Redeploy after adding environment variables
- **Solution**: Check spelling of variable name

**Issue**: API calls fail (CORS error)
- **Solution**: Verify VITE_API_URL includes `/api` at the end
- **Solution**: Check backend CORS is configured
- **Solution**: Ensure backend is running and accessible

**Issue**: Routes return 404 on refresh
- **Solution**: Vercel handles this automatically with React Router
- **Solution**: For Netlify, add `_redirects` file with `/* /index.html 200`

### General Issues

**Issue**: Free tier Render spins down
- **Solution**: First request after inactivity takes ~30 seconds
- **Solution**: This is normal for free tier
- **Solution**: Mention this in submission notes

**Issue**: Changes not showing after deploy
- **Solution**: Clear browser cache
- **Solution**: Try incognito/private browsing
- **Solution**: Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

## Post-Deployment Monitoring

### Check Render Logs
```bash
# On Render dashboard
- Go to your service
- Click "Logs" tab
- Monitor for errors
```

### Check Vercel Logs
```bash
# On Vercel dashboard
- Go to your project
- Click "Deployments"
- Click latest deployment
- View "Build Logs" and "Function Logs"
```

## Success Criteria ✅

Your deployment is successful when:
- [ ] Frontend loads without errors
- [ ] Can register and login
- [ ] Can perform all CRUD operations
- [ ] Data persists between sessions
- [ ] Works on mobile devices
- [ ] No console errors
- [ ] Backend responds to API calls
- [ ] MongoDB stores data correctly

## 🎉 Submission Ready!

Once all checkboxes are complete:
1. Take screenshots of the working app
2. Record a short demo video (optional but impressive)
3. Fill out submission form with URLs
4. Include demo credentials
5. Submit with confidence!

---

**Deployment Status**: Ready to deploy ✅

**Estimated Time**: 
- Backend deployment: 10-15 minutes
- Frontend deployment: 5-10 minutes
- Testing: 15-20 minutes
- **Total: ~45 minutes**

Good luck! 🚀
