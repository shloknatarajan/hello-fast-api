from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import random

app = FastAPI()

# Configure CORS - needed for development mode when frontend runs on different port
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React development server port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define API routes first (before catch-all route)
@app.get("/api/hello")
async def hello():
    random_number = random.randint(1, 100)  # Generate random number between 1 and 100
    return {
        "message": "Hello World",
        "random_number": random_number
    }

# Mount the React build directory
app.mount("/static", StaticFiles(directory="frontend/build/static"), name="static")

# Serve index.html for all non-API routes (this should be last)
@app.get("/{full_path:path}")
async def serve_react(full_path: str):
    return FileResponse("frontend/build/index.html")