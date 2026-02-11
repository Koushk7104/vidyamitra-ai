# VidyaMitra - Complete Setup Guide

## ✅ What's Been Completed

### Backend Setup
1. **Gemini AI Integration**
   - Updated `requirements.txt` with `google-generativeai`
   - Configured Gemini 1.5 Flash model in `ats_analyzer.py`
   - Added proper JSON parsing for AI responses
   - Improved error handling for resume analysis

2. **Resume Analysis Endpoints**
   - `/resume/parse` - Analyzes PDF resumes using Gemini AI
   - `/resume/health` - Health check endpoint

3. **Services**
   - `ats_analyzer.py` - Gemini-powered ATS score analysis
   - `skill_extractor.py` - Skill detection from resumes
   - `resume_scorer.py` - Resume scoring algorithm

### Frontend Setup
1. **Authentication Pages**
   - ✅ Login page with email/password and Google auth
   - ✅ Signup page with registration form
   - Email validation and error handling

2. **User Dashboard**
   - Resume upload interface
   - Real-time Gemini AI analysis
   - ATS score display
   - Detected skills visualization
   - Issues and improvements recommendations
   - Job role suggestions
   - Job search links

3. **Settings Page**
   - Profile management
   - Email and password updates
   - Privacy and notification preferences
   - Account information display

4. **Routing & Authentication**
   - React Router v6 setup
   - Firebase Authentication integration
   - Protected routes (login/signup/dashboard/settings)
   - Automatic redirect based on auth state

### Dependencies Added
**Frontend:**
- `react-router-dom` - Client-side routing
- `firebase` - Authentication and backend services
- `axios` - Already included for API calls

**Backend:**
- `google-generativeai` - Gemini AI integration
- `pyjwt` - JWT token support

---

## 🚀 How to Run

### Backend (Terminal 1)
```bash
cd d:\vidyamitra\backend
python -m uvicorn app.main:app --reload
```
Backend will run on: `http://localhost:8000`

### Frontend (Terminal 2)
```bash
cd d:\vidyamitra\frontend
npm run dev
```
Frontend will run on: `http://localhost:5173` (or next available port)

---

## 📝 Key Features

### 1. User Authentication
- **Registration**: Users can sign up with email/password
- **Login**: Email/password and Google OAuth
- **Persistent Sessions**: Firebase handles automatic session management

### 2. Resume Analysis (Gemini AI)
- Upload PDF resumes
- Get instant ATS score (0-100%)
- Extract relevant skills
- Identify issues and gaps
- Get improvement recommendations
- View recommended job roles
- Find related job opportunities

### 3. User Settings
- Update profile information
- Change email address
- Update password
- Manage preferences and notifications
- View account details

### 4. Complete User Flow
1. User visits app → Redirected to login
2. New users click "Sign up"
3. Register with email/password or Google
4. Logged in → Redirected to dashboard
5. Upload resume → Get Gemini AI analysis
6. View results and navigate to settings
7. Customize preferences
8. Logout when done

---

## 🔐 Security
- Firebase Authentication (industry standard)
- Email verification ready
- Password change requires recent login
- CORS enabled for frontend-backend communication

## 📊 API Response Format

### Resume Parse Endpoint
```json
{
  "resume_score": 75,
  "skills": ["python", "react", "fastapi"],
  "issues": ["Missing education section", "No projects listed"],
  "improvements": ["Add specific metrics to achievements", "Include GitHub profile link"],
  "recommended_roles": ["Junior Developer", "Full Stack Developer"],
  "job_links": ["https://www.google.com/search?q=python+jobs", ...]
}
```

---

## 🛠️ Tech Stack

**Frontend:**
- React 19
- React Router 6
- Firebase Auth
- Vite (Build tool)
- Axios (HTTP client)

**Backend:**
- FastAPI (Python)
- Gemini AI (google-generativeai)
- Firebase Admin SDK
- PDFPlumber (PDF parsing)
- Pydantic (Data validation)

---

## 📂 Project Structure

```
backend/
├── app/
│   ├── main.py (FastAPI app setup)
│   ├── routers/
│   │   └── resume.py (Resume endpoints)
│   └── services/
│       ├── ats_analyzer.py (Gemini AI)
│       ├── skill_extractor.py
│       └── resume_scorer.py
└── requirements.txt

frontend/
├── src/
│   ├── pages/
│   │   ├── login.jsx (Login page)
│   │   ├── signup.jsx (Signup page)
│   │   ├── dashboard.jsx (Main dashboard)
│   │   └── settings.jsx (Settings page)
│   ├── App.jsx (Router setup)
│   ├── firebase.js (Firebase config)
│   └── api/api.js
└── package.json
```

---

## 🔑 Environment Variables

### Backend (.env)
```
GEMINI_API_KEY="AIzaSyAoA_g1_69YnqVmtvnGOwi0DhCKn6bPWR8"
```

### Frontend (firebase.js)
- Firebase config already configured
- Ready to use with authentication

---

## ✨ Next Steps (Optional Enhancements)

1. **Database Integration**
   - Store user resumes in Firestore
   - Save analysis history
   - Track user progress

2. **Email Verification**
   - Send verification emails on signup
   - Resend verification links

3. **Additional Features**
   - Resume templates
   - Download analysis as PDF
   - Share resume with recruiters
   - Profile visibility settings

4. **Analytics**
   - Track popular skills
   - Dashboard analytics
   - Usage statistics

---

## 🐛 Troubleshooting

**Issue: Backend returns 401**
- Ensure Gemini API key is correct in .env
- Check CORS is enabled for http://localhost:5173

**Issue: Frontend won't connect to backend**
- Verify backend is running on http://localhost:8000
- Check CORS in main.py allows all origins

**Issue: Resume upload fails**
- Ensure PDF file is valid
- Check file size (usually < 10MB)
- Verify pdfplumber is installed

**Issue: Gemini AI returns errors**
- Verify API key in .env
- Check internet connection
- Ensure google-generativeai is installed

---

## 📧 Firebase Credentials

Your Firebase project is configured with:
- Email/Password Authentication
- Google OAuth
- Ready for Firestore integration

---

Enjoy your VidyaMitra application! 🎓
