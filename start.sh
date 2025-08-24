#!/bin/bash

echo "🚀 Starting MindEase..."
echo "======================"

# Check if .env file exists and has API key
if [ ! -f "backend/.env" ]; then
    echo "❌ backend/.env file not found. Please run ./setup.sh first."
    exit 1
fi

# Check if API key is set
if ! grep -q "GEMINI_API_KEY=.*[^your_gemini_api_key_here]" backend/.env; then
    echo "❌ Please set your Gemini API key in backend/.env"
    echo "   Get your API key from: https://makersuite.google.com/app/apikey"
    exit 1
fi

echo "✅ Environment configured"

# Function to cleanup background processes
cleanup() {
    echo ""
    echo "🛑 Stopping MindEase..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Start backend
echo "🔧 Starting backend server..."
cd backend
uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!
cd ..

# Wait a moment for backend to start
sleep 2

# Start frontend
echo "🎨 Starting frontend server..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "🎉 MindEase is starting up!"
echo "📱 Frontend: http://localhost:5173"
echo "🔧 Backend:  http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for both processes
wait
