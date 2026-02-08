# 🚀 QCard Railway Deployment - Step by Step

## ✅ Step 1: Git Setup (DONE)
Your code is ready and committed to git!

## 📋 Step 2: GitHub Repository

### Option A: Create on GitHub.com
1. Go to: **https://github.com/new**
2. Repository name: `qcard-mvp`
3. Make it **Public** (for demo purposes)
4. Click "Create repository"
5. Copy the repository URL

### Then push your code:
```bash
cd qcard-mvp
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/qcard-mvp.git
git push -u origin main
```

## 🚂 Step 3: Deploy on Railway

### Quick Deploy:
1. **Go to**: https://railway.app
2. **Sign in** with GitHub
3. Click **"Deploy from GitHub repo"**
4. **Select**: `qcard-mvp` repository
5. **Wait** for Railway to auto-detect your app
6. **Deploy!**

### What Railway Will Do:
✅ **Detect**: Node.js backend + Next.js frontend  
✅ **Create**: PostgreSQL database automatically  
✅ **Deploy**: Both frontend and backend  
✅ **Provide**: Live URLs for demo  

## 🎯 After Deployment

You'll get these URLs:
- **Frontend Demo**: `https://qcard-mvp.railway.app` 
- **Backend API**: `https://qcard-backend.railway.app`

## 🎪 Demo Ready Features

### Registration Flow:
1. **Visit frontend URL**
2. **Register company** (creates admin account)
3. **Dashboard** shows spending analytics
4. **Issue cards** to team members
5. **Track transactions** in real-time

### Qatar Market Demo Points:
✅ **QAR Currency**: Native Qatar Riyal support  
✅ **Arabic Ready**: UI structure for RTL  
✅ **Local Banking**: Architecture for QNB, CBQ, QIIB  
✅ **vs Alaan**: Qatar-first, not UAE expansion  

## 🔧 If You Need Manual Config

Railway should auto-configure everything, but if needed:

**Environment Variables** (Railway sets these automatically):
- `DATABASE_URL`: PostgreSQL connection
- `JWT_SECRET`: Authentication secret
- `FRONTEND_URL`: CORS configuration

---

**🎉 Your QCard demo will be live and ready to show investors/customers!**

Share the frontend URL to showcase your Qatar corporate card platform.