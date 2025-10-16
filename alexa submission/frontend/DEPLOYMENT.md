# Frontend Deployment Guide

## Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Navigate to frontend directory:
```bash
cd frontend
```

3. Login to Vercel:
```bash
vercel login
```

4. Deploy:
```bash
vercel
```

5. Follow prompts:
   - Set up and deploy: Yes
   - Which scope: Your account
   - Link to existing project: No
   - Project name: todo-app
   - Directory: ./
   - Override settings: No

6. Add environment variable in Vercel dashboard:
   - Go to Project Settings > Environment Variables
   - Add: `VITE_API_URL` = Your Render backend URL + /api
   - Example: `https://todo-app-backend-xxxx.onrender.com/api`

7. Redeploy to apply environment variables:
```bash
vercel --prod
```

## Deploy to Netlify (Alternative)

1. Build the app:
```bash
npm run build
```

2. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

3. Login:
```bash
netlify login
```

4. Deploy:
```bash
netlify deploy --prod --dir=dist
```

5. Add environment variable:
   - Go to Site Settings > Build & Deploy > Environment
   - Add: `VITE_API_URL` = Your backend URL + /api

6. Trigger redeploy from Netlify dashboard

## Your Live App

After deployment, you'll have:
- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-backend.onrender.com`

Test the app and include the live link in your submission!
