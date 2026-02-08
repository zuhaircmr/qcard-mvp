# QCard MVP - Demo Deployment Guide

## 🚀 Quick Demo Deployment Options

### Option 1: Railway (Recommended for Demos)
**Why Railway**: One-click deployment, handles database, simple setup

#### Steps:
1. **Push to GitHub**:
```bash
cd qcard-mvp
git init
git add .
git commit -m "QCard MVP initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/qcard-mvp.git
git push -u origin main
```

2. **Deploy Backend + Database**:
- Go to [railway.app](https://railway.app)
- Sign up/login with GitHub
- Click "Deploy from GitHub repo"
- Select your `qcard-mvp` repository
- Railway will auto-detect and deploy both backend + PostgreSQL

3. **Deploy Frontend**:
- Create new Railway service from same repo
- Set root directory: `/frontend`
- Add environment variable: `NEXT_PUBLIC_BACKEND_URL=https://your-backend-url.railway.app`

#### Environment Variables for Railway:
**Backend Service:**
```
DATABASE_URL=postgresql://postgres:password@postgres:5432/qcard
JWT_SECRET=your-demo-secret-key
NODE_ENV=production
```

**Frontend Service:**
```
NEXT_PUBLIC_BACKEND_URL=https://your-backend-url.railway.app
```

### Option 2: Vercel + Railway
**Frontend on Vercel, Backend on Railway**

#### Backend on Railway:
- Same as above, just deploy backend
- Note the backend URL

#### Frontend on Vercel:
```bash
cd frontend
npm install -g vercel
vercel
```
- Set environment variable: `NEXT_PUBLIC_BACKEND_URL=https://your-railway-backend.railway.app`

### Option 3: DigitalOcean App Platform
- Upload to GitHub
- Go to DigitalOcean Apps
- Create app from GitHub repo
- Configure services (backend + frontend + database)

## 🔧 Pre-Deployment Setup

### 1. Update CORS for Production
```bash
# In backend/src/index.ts, update CORS:
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://your-frontend-domain.vercel.app',
    'https://your-frontend-domain.railway.app'
  ],
  credentials: true
}));
```

### 2. Database Migration Script
```bash
# In backend/package.json, add:
"scripts": {
  ...
  "deploy": "npx prisma migrate deploy && npx prisma generate && npm start"
}
```

### 3. Production Environment Files
Create `.env.production` files for each environment.

## 📱 Demo URLs Structure
After deployment, you'll get:
- **Frontend**: `https://qcard-mvp.vercel.app` or `https://qcard-frontend.railway.app`
- **Backend API**: `https://qcard-backend.railway.app`
- **Database**: Managed by Railway

## 🎯 Demo Script
**For Investors/Customers:**

### 1. Landing Page
"This is QCard - Corporate card management built specifically for Qatar businesses"

### 2. Dashboard Tour
- "Real-time spending overview"
- "Active cards and team management" 
- "Transaction monitoring with QAR currency"
- "Qatar-focused features vs UAE-based Alaan"

### 3. Key Features Demo
- Issue new corporate card
- Set spending limits
- View transaction analytics
- Category management

### 4. Qatar Market Positioning
- "Local banking integration ready"
- "QAR native support"  
- "Arabic language structure"
- "Qatar compliance framework"

## ⚡ One-Click Deploy Buttons

### Railway Deploy
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new/template/...)