# MindEase - AI Therapy Chat Assistant

A supportive therapy chat application powered by Google's Gemini AI that provides empathetic, helpful responses to users.

## Features

- 🤖 AI-powered therapeutic conversations using Gemini API
- 💬 Real-time chat interface with typing indicators
- 🎨 Clean, soothing UI with TailwindCSS
- 🔄 Conversation history preservation
- ⚡ Fast development with Vite
- 🚀 Simple FastAPI backend

## Tech Stack

- **Frontend**: React + Vite + TailwindCSS
- **Backend**: FastAPI + Uvicorn
- **AI**: Google Gemini API
- **Language**: TypeScript (Frontend) + Python (Backend)

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- Google Gemini API key

### 1. Clone and Setup

```bash
# Navigate to the project directory
cd "vite ai therpy"

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
pip install -r requirements.txt
```

### 2. Environment Configuration

Create a `.env` file in the backend directory:

```bash
cd backend
touch .env
```

Add your Gemini API key to the `.env` file:

```
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Running the Application

#### Start the Backend (Terminal 1)
```bash
cd backend
uvicorn main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`

#### Start the Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 4. Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Start chatting with MindEase - the AI therapy assistant
3. The application will maintain conversation context throughout your session

## API Endpoints

- `POST /chat` - Send a message and receive AI response
  - Request body: `{"message": "your message here"}`
  - Response: `{"response": "AI response here"}`

## Project Structure

```
vite ai therpy/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.tsx         # Main app component
│   │   └── main.tsx        # Entry point
│   ├── package.json
│   └── vite.config.ts
├── backend/                 # FastAPI backend
│   ├── main.py             # FastAPI application
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Environment variables
└── README.md              # This file
```

## Getting a Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the key and add it to your `.env` file

## Development

- Frontend hot reload is enabled with Vite
- Backend auto-reload is enabled with Uvicorn
- CORS is configured for local development

## License

MIT License
