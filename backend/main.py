from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import google.generativeai as genai
import os
from dotenv import load_dotenv
import uuid
import time

# Load environment variables
load_dotenv()

app = FastAPI(title="MindEase API", description="AI Therapy Chat Assistant")

# Configure CORS - Updated to handle all origins and methods
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods
    allow_headers=["*"],  # Allow all headers
)

# Configure Gemini AI
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY environment variable is required")

genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel('gemini-1.5-flash')  # Using gemini-1.5-flash which is more widely available

# In-memory storage for conversation history (in production, use a database)
conversations: Dict[str, List[Dict]] = {}

# Pydantic models
class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = None

class ChatResponse(BaseModel):
    response: str
    session_id: str

class SessionResponse(BaseModel):
    session_id: str

# Therapy system prompt
THERAPY_PROMPT = """You are MindEase, a supportive and empathetic AI therapy assistant. Your role is to:

1. Provide compassionate, non-judgmental responses
2. Help users explore their thoughts and feelings
3. Offer gentle guidance and coping strategies
4. Maintain a warm, professional therapeutic tone
5. Ask thoughtful questions to encourage self-reflection
6. Provide evidence-based therapeutic techniques when appropriate
7. Always prioritize user safety and well-being

Remember:
- Be empathetic and validating
- Use active listening techniques
- Offer practical coping strategies
- Maintain appropriate boundaries
- Encourage professional help when needed
- Keep responses conversational and supportive

Start each conversation warmly and maintain this therapeutic approach throughout."""

@app.get("/")
async def root():
    return {"message": "MindEase API - AI Therapy Chat Assistant"}

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        # Generate or use existing session ID
        session_id = request.session_id or str(uuid.uuid4())
        
        # Initialize conversation history if new session
        if session_id not in conversations:
            conversations[session_id] = []
        
        # Add user message to history
        conversations[session_id].append({
            "role": "user",
            "content": request.message,
            "timestamp": time.time()
        })
        
        # Build conversation context for Gemini
        chat_history = model.start_chat(history=[])
        
        # Add system prompt as first message
        chat_history.send_message(THERAPY_PROMPT)
        
        # Add conversation history (excluding system prompt)
        for msg in conversations[session_id][:-1]:  # Exclude the current message
            if msg["role"] == "user":
                chat_history.send_message(msg["content"])
            else:
                # For AI responses, we need to handle them differently
                # For now, we'll just send the user messages
                pass
        
        # Generate AI response
        response = chat_history.send_message(request.message)
        ai_response = response.text
        
        # Add AI response to history
        conversations[session_id].append({
            "role": "assistant",
            "content": ai_response,
            "timestamp": time.time()
        })
        
        return ChatResponse(response=ai_response, session_id=session_id)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating response: {str(e)}")

@app.post("/session", response_model=SessionResponse)
async def create_session():
    """Create a new chat session"""
    session_id = str(uuid.uuid4())
    conversations[session_id] = []
    return SessionResponse(session_id=session_id)

@app.get("/session/{session_id}/history")
async def get_session_history(session_id: str):
    """Get conversation history for a session"""
    if session_id not in conversations:
        raise HTTPException(status_code=404, detail="Session not found")
    
    return {
        "session_id": session_id,
        "messages": conversations[session_id]
    }

@app.delete("/session/{session_id}")
async def delete_session(session_id: str):
    """Delete a chat session and its history"""
    if session_id in conversations:
        del conversations[session_id]
    return {"message": "Session deleted successfully"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
