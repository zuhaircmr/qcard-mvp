#!/bin/bash

echo "🚀 QCard MVP - Demo Deployment Setup"
echo "===================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📝 Initializing Git repository..."
    git init
    git add .
    git commit -m "QCard MVP - Initial commit for demo deployment"
    
    echo ""
    echo "✅ Git repository initialized"
    echo ""
    echo "📋 Next Steps:"
    echo "1. Create a GitHub repository: https://github.com/new"
    echo "2. Add remote origin:"
    echo "   git remote add origin https://github.com/yourusername/qcard-mvp.git"
    echo "3. Push to GitHub:"
    echo "   git push -u origin main"
    echo ""
else
    echo "📝 Git already initialized. Committing latest changes..."
    git add .
    git commit -m "QCard MVP - Updated for demo deployment" || echo "No changes to commit"
fi

echo "🔗 Deployment Options:"
echo ""
echo "🌟 RECOMMENDED: Railway (Full Stack)"
echo "   1. Go to: https://railway.app"
echo "   2. Connect your GitHub repo"
echo "   3. Deploy backend + frontend + database"
echo "   URL: https://railway.app/new"
echo ""
echo "⚡ Alternative: Vercel (Frontend) + Railway (Backend)"
echo "   Backend: Deploy on Railway"
echo "   Frontend: Run 'cd frontend && npx vercel'"
echo ""
echo "📱 After Deployment:"
echo "   - Your demo will be live at: https://your-app.railway.app"
echo "   - Backend API at: https://your-backend.railway.app"
echo "   - Share the frontend URL with investors/customers"
echo ""
echo "🎯 Demo Features Ready:"
echo "   ✅ Company registration"
echo "   ✅ Dashboard with analytics"
echo "   ✅ Card management"  
echo "   ✅ Transaction tracking"
echo "   ✅ Qatar market positioning"
echo ""
echo "🇶🇦 Qatar-specific features:"
echo "   ✅ QAR currency support"
echo "   ✅ Arabic-ready UI structure"
echo "   ✅ Local banking integration architecture"
echo ""
echo "Happy demoing! 🚀"