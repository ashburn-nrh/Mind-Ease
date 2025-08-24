#!/bin/bash

echo "🚀 Deploying MindEase to Railway..."
echo "=================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Git repository not found. Please initialize git first:"
    echo "   git init"
    echo "   git add ."
    echo "   git commit -m 'Initial commit'"
    exit 1
fi

# Check if remote origin exists
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "❌ No remote origin found. Please add your GitHub repository:"
    echo "   git remote add origin https://github.com/yourusername/your-repo.git"
    exit 1
fi

# Push to GitHub
echo "📤 Pushing to GitHub..."
git add .
git commit -m "Deploy to Railway - $(date)"
git push origin main

echo ""
echo "✅ Code pushed to GitHub!"
echo ""
echo "🎯 Next steps:"
echo "1. Go to https://railway.app"
echo "2. Sign up/Login with GitHub"
echo "3. Click 'New Project' → 'Deploy from GitHub repo'"
echo "4. Select your repository"
echo "5. In the Variables tab, add:"
echo "   GEMINI_API_KEY=your_actual_api_key_here"
echo ""
echo "🚀 Railway will automatically deploy your app!"
echo "📱 Your app will be available at: https://your-app.railway.app"
echo ""
echo "💡 Don't forget to update the frontend's VITE_API_URL with your Railway backend URL"
