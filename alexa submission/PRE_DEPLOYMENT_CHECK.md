# ✅ Pre-Deployment Verification

Run through this checklist before deploying to ensure everything is ready!

---

## 📦 Files Ready for Deployment

### ✅ Backend Files
- [x] `server.js` - Main server with CORS configured for Vercel/Netlify
- [x] `package.json` - All dependencies listed
- [x] `vercel.json` - Vercel configuration (if deploying backend to Vercel)
- [x] `.env.example` - Environment variables template
- [x] Models (User.js, Todo.js)
- [x] Routes (auth.js, todos.js)
- [x] Middleware (auth.js)
- [x] Config (db.js)

### ✅ Frontend Files
- [x] `package.json` - All dependencies listed
- [x] `vite.config.js` - Vite configuration
- [x] `vercel.json` - Vercel deployment config
- [x] `netlify.toml` - Netlify deployment config
- [x] `public/_redirects` - Netlify redirects for React Router
- [x] `.env.example` - Environment variables template
- [x] All React components and pages
- [x] API integration layer

---

## 🔍 Quick Verification Tests

### Test Backend Locally

1. **Start backend**:
   ```bash
   cd backend
   npm run dev
   ```

2. **Verify it's running**:
   - Open: http://localhost:5000
   - Should see: `{"message": "Todo API is running!"}`
   - Check console shows: "MongoDB Connected"

3. **Test registration** (using curl or Postman):
   ```bash
   curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"name":"Test","email":"test@test.com","password":"test123"}'
   ```
   - Should return user object with token

### Test Frontend Locally

1. **Start frontend** (new terminal):
   ```bash
   cd frontend
   npm run dev
   ```

2. **Open browser**:
   - Visit: http://localhost:3000
   - Should see login/register page
   - No console errors

3. **Test full flow**:
   - Register a new user
   - Login
   - Create a todo
   - Mark as complete
   - Delete todo
   - Logout

---

## 📝 Environment Variables Checklist

### Backend Environment Variables

You'll need these for Render deployment:

```env
✅ MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-app
✅ JWT_SECRET=your-secret-key-min-32-characters
✅ NODE_ENV=production
✅ PORT=5000
```

**Have you:**
- [ ] Created MongoDB Atlas cluster?
- [ ] Got connection string?
- [ ] Tested connection string works?
- [ ] Generated a secure JWT secret? (min 32 chars)

**Generate JWT Secret:**
```bash
# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or online: https://randomkeygen.com/
```

### Frontend Environment Variables

You'll need this for Vercel/Netlify:

```env
✅ VITE_API_URL=https://your-backend-url.onrender.com/api
```

**Note**: You'll add this AFTER deploying the backend!

---

## 🔐 MongoDB Atlas Setup

### Verify MongoDB is Ready

- [ ] Cluster created and active (green status)
- [ ] Database user created with password
- [ ] Network access configured (0.0.0.0/0 for all IPs)
- [ ] Connection string obtained
- [ ] Connection string tested locally

### Get Connection String

1. Go to MongoDB Atlas Dashboard
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your actual password
6. Add database name at the end: `/todo-app`

**Example**:
```
mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/todo-app?retryWrites=true&w=majority
```

---

## 🚀 Deployment Readiness Check

### Backend Ready?

Run these checks:

```bash
cd backend

# Check package.json exists
ls package.json

# Check all files are there
ls config/ models/ routes/ middleware/ utils/

# Verify dependencies install
npm install

# Run the server
npm start
```

**Checklist**:
- [ ] `npm install` completes without errors
- [ ] `npm start` starts the server
- [ ] Server connects to MongoDB
- [ ] API endpoints respond correctly
- [ ] No errors in console

### Frontend Ready?

Run these checks:

```bash
cd frontend

# Check package.json exists
ls package.json

# Verify dependencies install
npm install

# Test build process
npm run build

# Check dist folder is created
ls dist/
```

**Checklist**:
- [ ] `npm install` completes without errors
- [ ] `npm run build` completes successfully
- [ ] `dist` folder is created
- [ ] `dist` folder contains HTML, JS, CSS files
- [ ] No build errors or warnings

---

## 📊 Build Test

### Test Production Build

```bash
# Build frontend
cd frontend
npm run build

# Preview production build
npm run preview
```

- [ ] Build completes without errors
- [ ] Preview server starts
- [ ] App works in preview mode
- [ ] No console errors

---

## 🔒 Security Checklist

- [ ] JWT_SECRET is strong (32+ characters)
- [ ] MongoDB password is strong
- [ ] `.env` files are in `.gitignore`
- [ ] No sensitive data in code
- [ ] CORS is properly configured
- [ ] API routes are protected with auth middleware

---

## 📱 Features Verification

Test all features one more time:

### Authentication
- [ ] Can register new user
- [ ] Can login with registered user
- [ ] Invalid credentials show error
- [ ] Token is stored in localStorage
- [ ] Protected routes redirect to login when not authenticated
- [ ] Logout clears token and redirects

### Todo Management
- [ ] Can create new todo
- [ ] Can view all todos
- [ ] Can mark todo as complete
- [ ] Can unmark completed todo
- [ ] Can delete todo
- [ ] Confirmation dialog shows before delete
- [ ] All CRUD operations work

### Filtering
- [ ] "All" filter shows all todos
- [ ] "Active" filter shows only incomplete
- [ ] "Completed" filter shows only completed
- [ ] "High Priority" filter shows high priority todos
- [ ] Stats update correctly

### UI/UX
- [ ] Mobile responsive design works
- [ ] All buttons are clickable
- [ ] Forms validate input
- [ ] Error messages display correctly
- [ ] Loading states show when appropriate
- [ ] Animations are smooth

---

## 📄 Documentation Check

Make sure you have these files:

- [ ] README.md - Main documentation
- [ ] START_HERE.md - Quick start guide
- [ ] DEPLOY_NOW.md - Deployment instructions
- [ ] QUICKSTART.md - 5-minute setup
- [ ] SETUP_INSTRUCTIONS.md - Detailed setup
- [ ] DEPLOYMENT_CHECKLIST.md - Full deployment guide
- [ ] PROJECT_SUMMARY.md - Project overview
- [ ] ARCHITECTURE.md - System architecture

---

## 🎯 Deployment Platform Accounts

### Create Accounts (If Not Already)

**For Backend - Render**:
- [ ] Go to https://render.com
- [ ] Sign up (use GitHub for easier deployment)
- [ ] Verify email

**For Frontend - Vercel**:
- [ ] Go to https://vercel.com
- [ ] Sign up with GitHub
- [ ] Authorize Vercel

**OR Netlify**:
- [ ] Go to https://netlify.com
- [ ] Sign up with GitHub
- [ ] Authorize Netlify

---

## 📋 Pre-Deployment Summary

### You Should Have:

1. **Working local application**
   - Backend running on port 5000
   - Frontend running on port 3000
   - All features working
   - No console errors

2. **MongoDB Atlas**
   - Cluster active
   - User created
   - Network access configured
   - Connection string ready

3. **Deployment accounts**
   - Render account (for backend)
   - Vercel or Netlify account (for frontend)

4. **Environment variables ready**
   - Backend: MONGODB_URI, JWT_SECRET, NODE_ENV, PORT
   - Frontend: VITE_API_URL (will add after backend deploy)

5. **Code is deployment-ready**
   - All configuration files in place
   - Build process tested
   - No errors or warnings

---

## ✅ Final Checklist

Before you deploy:

- [ ] All files committed (if using Git)
- [ ] `.env` files are NOT committed (in .gitignore)
- [ ] Build process tested successfully
- [ ] All features tested locally
- [ ] MongoDB connection tested
- [ ] Environment variables prepared
- [ ] Deployment accounts created
- [ ] Documentation reviewed

---

## 🎉 You're Ready!

If all checkboxes are checked, you're ready to deploy!

### Next Steps:

1. **Read**: [`DEPLOY_NOW.md`](./DEPLOY_NOW.md)
2. **Deploy Backend** to Render (20 minutes)
3. **Deploy Frontend** to Vercel/Netlify (10 minutes)
4. **Test** deployed app (15 minutes)
5. **Submit** with live URLs! 🚀

---

## 🆘 If Something's Not Working

### Common Issues Before Deployment

**MongoDB connection fails locally**:
- Check connection string format
- Verify username/password
- Ensure network access is 0.0.0.0/0
- Try connecting with MongoDB Compass

**Build fails**:
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Check for any missing dependencies

**App doesn't work locally**:
- Make sure both backend AND frontend are running
- Check backend is on port 5000
- Check frontend is on port 3000
- Verify `.env` files are configured
- Check browser console for errors

**Port already in use**:
- Kill the process using the port
- Or change PORT in `.env`
- Update frontend `.env` to match

---

**Status**: ✅ All configuration files created and ready!

**Time to Deploy**: Approximately 30-45 minutes total

**Ready?** Go to [`DEPLOY_NOW.md`](./DEPLOY_NOW.md) to start deployment! 🚀
