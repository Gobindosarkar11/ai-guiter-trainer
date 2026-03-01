# AI Guitar Trainer MVP

Welcome to the AI Guitar Trainer repository! The codebase is split into two main sections:
1. `ai-guitar-trainer-frontend/` - The Next.js React Application
2. `audio-service/` - The Python FastAPI microservice
3. `supabase/` - Database SQL schema

## Prerequisites
- Node.js (v18+)
- Python 3.9+ (Make sure it is added to your PATH, or installed via the Microsoft Store if on Windows)
- A Supabase account (for database/auth)
- An OpenAI account (for API keys)

## 1. Setting up the Next.js Frontend
Navigate to the frontend folder, install dependencies, and run the development server:
```bash
cd ai-guitar-trainer-frontend
npm install
npm run dev
```

Next, duplicate or edit the generated `.env.local` to include your actual API keys:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_key
OPENAI_API_KEY=your_openai_api_key
```

## 2. Setting up the Python Audio Service
Navigate to the audio service folder, create a virtual environment, and install dependencies:
```bash
cd audio-service
python -m venv venv

# On Windows:
venv\Scripts\activate
# On Mac/Linux:
# source venv/bin/activate

pip install -r requirements.txt
```

Finally, start the FastAPI server:
```bash
uvicorn main:app --reload --port 8000
```

## 3. Database Initialization
Copy the contents of `supabase/schema.sql` into the Supabase SQL Editor in your cloud dashboard and run it to create the required tables.

## Testing the Flow
1. Open the Next.js app on `http://localhost:3000`. You will see the AI-generated Daily Lesson on the dashboard (note: requires OpenAI API key to fetch actual data).
2. Click **Start Practice** to go to the Practice Room.
3. Allow Microphone access and start recording. 
4. The system will send 3-second audio chunks to the Python API running on `http://localhost:8000`, which will perform local analysis using `librosa` and return the recognized chord or whether the string is muted.
