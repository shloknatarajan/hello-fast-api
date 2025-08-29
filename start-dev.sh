#!/bin/bash

# Start development servers script
echo "🚀 Starting development servers..."

# Function to kill background processes on exit
cleanup() {
    echo "🛑 Stopping servers..."
    jobs -p | xargs -r kill
    exit
}

# Set up trap to cleanup on script exit
trap cleanup SIGINT SIGTERM EXIT

# Start FastAPI backend with hot reload
echo "📡 Starting FastAPI backend..."
pixi run uvicorn server:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# Give backend a moment to start
sleep 2

# Start React frontend development server
echo "⚛️  Starting React frontend..."
cd frontend
# Kill any existing React dev server on port 3000
lsof -ti:3000 | xargs kill -9 2>/dev/null || true
npm start &
FRONTEND_PID=$!

# Wait for user to stop the script
echo "✅ Both servers are running!"
echo "   - Backend (FastAPI): http://localhost:8000"
echo "   - Frontend (React):  http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for background processes
wait