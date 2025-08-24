# 🚀 MindEase Deployment Guide

This guide covers multiple deployment options for your MindEase AI Therapy Chat Assistant.

## 📋 Prerequisites

Before deploying, ensure you have:

- A Google Gemini API key
- A GitHub account (for most deployment options)
- Your application working locally

## 🎯 Deployment Options

### Option 1: Railway (Recommended - Easiest)

Railway is perfect for full-stack applications and offers a generous free tier.

#### Steps:

1. **Create Railway Account**

   ```bash
   # Visit https://railway.app and sign up with GitHub
   ```

2. **Prepare Your Repository**

   ```bash
   # Make sure your code is pushed to GitHub
   git add .
   git commit -m "Prepare for deployment"
   git push origin main
   ```

3. **Deploy on Railway**

   - Go to https://railway.app
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository
   - Railway will automatically detect the configuration

4. **Set Environment Variables**

   - In your Railway project dashboard
   - Go to "Variables" tab
   - Add: `GEMINI_API_KEY=your_actual_api_key_here`

5. **Get Your URLs**
   - Railway will provide a URL like: `https://your-app.railway.app`
   - Use this URL for your frontend's `VITE_API_URL`

### Option 2: Render (Alternative)

Render offers free hosting for both frontend and backend.

#### Backend Deployment:

1. **Create Render Account**: https://render.com
2. **New Web Service** → Connect GitHub repo
3. **Configure**:
   - **Build Command**: `pip install -r backend/requirements.txt`
   - **Start Command**: `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Environment Variables**: `GEMINI_API_KEY=your_key`

#### Frontend Deployment:

1. **New Static Site** → Connect GitHub repo
2. **Configure**:
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`
   - **Environment Variables**: `VITE_API_URL=https://your-backend-url.onrender.com`

### Option 3: Vercel + Railway

Deploy frontend on Vercel and backend on Railway.

#### Frontend (Vercel):

1. **Create Vercel Account**: https://vercel.com
2. **Import Project** → Select your GitHub repo
3. **Configure**:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Environment Variables**: `VITE_API_URL=https://your-railway-backend.railway.app`

#### Backend (Railway):

Follow the Railway steps above for backend deployment.

### Option 4: Heroku (Paid)

Heroku requires a paid plan but is very reliable.

#### Steps:

1. **Install Heroku CLI**

   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   ```

2. **Create Heroku App**

   ```bash
   heroku create your-mindease-app
   ```

3. **Set Environment Variables**

   ```bash
   heroku config:set GEMINI_API_KEY=your_actual_api_key
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

## 🔧 Configuration Files

### For Railway (Already Created):

- `railway.json` - Railway configuration
- `Procfile` - Process definition
- `nixpacks.toml` - Build configuration

### For Other Platforms:

#### Render (render.yaml):

```yaml
services:
  - type: web
    name: mindease-backend
    env: python
    buildCommand: pip install -r backend/requirements.txt
    startCommand: cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: GEMINI_API_KEY
        value: your_api_key_here

  - type: web
    name: mindease-frontend
    env: static
    buildCommand: cd frontend && npm install && npm run build
    staticPublishPath: frontend/dist
    envVars:
      - key: VITE_API_URL
        value: https://your-backend-url.onrender.com
```

#### Vercel (vercel.json):

```json
{
  "buildCommand": "cd frontend && npm install && npm run build",
  "outputDirectory": "frontend/dist",
  "framework": "vite",
  "env": {
    "VITE_API_URL": "https://your-backend-url.railway.app"
  }
}
```

## 🌐 Domain Configuration

### Custom Domain (Optional):

1. **Purchase Domain**: From providers like Namecheap, GoDaddy, etc.
2. **Configure DNS**: Point to your deployment URL
3. **SSL Certificate**: Most platforms provide automatic SSL

### Environment Variables for Production:

```bash
# Backend
GEMINI_API_KEY=your_actual_gemini_api_key

# Frontend
VITE_API_URL=https://your-backend-url.railway.app
```

## 🔍 Post-Deployment Checklist

- [ ] Backend is responding to health checks
- [ ] Frontend can communicate with backend
- [ ] API key is properly configured
- [ ] CORS is working correctly
- [ ] Chat functionality is working
- [ ] SSL certificate is active
- [ ] Custom domain is configured (if applicable)

## 🚨 Troubleshooting

### Common Issues:

1. **CORS Errors**:

   - Ensure backend CORS allows your frontend domain
   - Check that `allow_origins` includes your frontend URL

2. **API Key Issues**:

   - Verify the API key is set in environment variables
   - Check that the key has access to the Gemini model

3. **Build Failures**:

   - Check that all dependencies are in requirements.txt
   - Ensure Node.js and Python versions are compatible

4. **Port Issues**:
   - Use `$PORT` environment variable in production
   - Don't hardcode port numbers

## 📊 Monitoring

### Railway:

- Built-in monitoring dashboard
- Logs available in real-time
- Performance metrics

### Render:

- Application logs
- Performance monitoring
- Uptime tracking

### Vercel:

- Analytics dashboard
- Performance insights
- Error tracking

## 💰 Cost Estimation

### Free Tiers:

- **Railway**: $5/month free tier (generous)
- **Render**: Free tier available
- **Vercel**: Free tier for personal projects
- **Heroku**: Paid plans only

### Estimated Monthly Costs:

- **Railway**: $5-10/month
- **Render**: $7-15/month
- **Vercel + Railway**: $5-15/month
- **Heroku**: $25+/month

## 🎉 Success!

Once deployed, your MindEase application will be available to users worldwide, providing AI-powered therapeutic conversations 24/7.

Remember to:

- Monitor your API usage
- Keep your dependencies updated
- Backup your data regularly
- Test the application periodically

Happy deploying! 🚀
