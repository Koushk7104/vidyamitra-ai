# VidyaMitra

Upload a PDF résumé and get an ATS-style score, the skills it found, issues to fix and roles to consider.

## How it works

1. You sign in with Firebase and upload a PDF.
2. The FastAPI backend extracts the text with pdfplumber.
3. Gemini reviews it and returns a score, skills, issues and suggested roles.
4. If Gemini is unavailable, a rule-based score is used instead.

## Built with

React, Vite, Firebase Auth, FastAPI, pdfplumber, Google Gemini

## Run it

Create `backend/.env` with your own key:

```
GEMINI_API_KEY="your_gemini_api_key_here"
```

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

```bash
cd frontend
npm install
npm run dev
```

More detail is in [SETUP_GUIDE.md](SETUP_GUIDE.md).
