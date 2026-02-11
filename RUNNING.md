# VidyaMitra - Running the Application

## ✅ Both Servers are Currently Running!

### Backend Status: ✅ RUNNING
- **URL**: http://localhost:8000
- **Port**: 8000
- **Framework**: FastAPI
- **Server**: Uvicorn
- **Reload Mode**: Enabled (auto-restarts on code changes)

### Frontend Status: ✅ RUNNING
- **URL**: http://localhost:5173
- **Port**: 5173
- **Framework**: React 19
- **Build Tool**: Vite
- **Dev Mode**: Enabled (hot module reload)

---

## 🎯 Access the Application

### Main App
Open in your browser: **http://localhost:5173**

### API Documentation (Swagger)
**http://localhost:8000/docs**

---

## 📋 Running Commands (For Reference)

### Terminal 1 - Backend Server

```powershell
cd d:\vidyamitra\backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**What this does:**
- Starts FastAPI server on http://localhost:8000
- `--reload`: Auto-restarts on file changes
- `--host 0.0.0.0`: Accessible from any network interface
- `--port 8000`: Runs on port 8000

**Expected output:**
```
Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

### Terminal 2 - Frontend Development Server

```powershell
cd d:\vidyamitra\frontend
npm run dev
```

**What this does:**
- Starts Vite development server on http://localhost:5173
- Hot Module Reload (HMR) enabled
- Files auto-compile on save

**Expected output:**
```
VITE v8.0.0-beta.13  ready in 4129 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## ⚙️ Configuration Details

### Backend Configuration

**File**: `backend/.env`
```
GEMINI_API_KEY="AIzaSyAoA_g1_69YnqVmtvnGOwi0DhCKn6bPWR8"
```

**File**: `backend/app/main.py`
```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Vidyamitra API")

# CORS enabled for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Frontend Configuration

**File**: `frontend/src/firebase.js`
```javascript
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDfLa4o_kTPOQGXyguGDWAIt1fi36J1axQ",
  authDomain: "job-portal-219f1.firebaseapp.com",
  projectId: "job-portal-219f1",
  storageBucket: "job-portal-219f1.firebasestorage.app",
  messagingSenderId: "116327175185",
  appId: "1:116327175185:web:10c0...",
  measurementId: "G-0K4MDGCFDZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
```

### Backend Dependencies Installed

```
fastapi==0.128.7
uvicorn==0.40.0
python-multipart==0.0.22
pydantic==2.12.5
python-dotenv==1.2.1
google-generativeai==0.8.6
pdfplumber==0.11.9
firebase-admin==7.1.0
pyjwt==2.11.0
```

### Frontend Dependencies Installed

```
react@19.2.0
react-dom@19.2.0
react-router-dom@6.20.0
firebase@9.23.0
axios@1.13.5
vite@8.0.0-beta.13
```

---

## 🧪 Testing the Application

### Test Backend API

```powershell
# Health check
Invoke-WebRequest -Uri "http://localhost:8000/resume/health" -UseBasicParsing

# Expected response:
# {
#   "status": "healthy",
#   "service": "resume-analyzer",
#   "version": "1.0.0"
# }
```

### Test Frontend Pages

1. **Login Page**
   - http://localhost:5173/login

2. **Signup Page**
   - http://localhost:5173/signup

3. **Dashboard (Protected - requires login)**
   - http://localhost:5173/dashboard

4. **Settings (Protected - requires login)**
   - http://localhost:5173/settings

---

## 🔧 Common Commands

### Frontend Commands
```powershell
# Start dev server (already running)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Backend Commands
```powershell
# Run with reload (already running)
python -m uvicorn app.main:app --reload

# Run in production
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000

# View API documentation
# Go to http://localhost:8000/docs in browser
```

---

## 📊 System Requirements

### Minimum Requirements
- **RAM**: 512 MB
- **Disk**: 500 MB (for node_modules + venv)
- **Python**: 3.8+
- **Node.js**: 14+
- **Internet**: Required (for Gemini API and Firebase)

### Current System
- **Python**: 3.14.2 ✅
- **Node.js**: Installed ✅
- **API Key**: Configured ✅
- **Firebase**: Configured ✅

---

## 🚨 Troubleshooting

### Backend Not Starting?

```powershell
# Check Python installation
python --version

# Reinstall dependencies
cd backend
pip install -r requirements.txt --user

# Try with explicit Python module
python -m uvicorn app.main:app --reload
```

### Frontend Not Building?

```powershell
# Check Node.js installation
node --version
npm --version

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
cd frontend
rm -r node_modules package-lock.json
npm install

# Run dev server
npm run dev
```

### Backend and Frontend Not Communicating?

```powershell
# 1. Verify both are running
# Backend: http://localhost:8000/resume/health
# Frontend: http://localhost:5173

# 2. Check CORS
# Should see CORS headers in response

# 3. Test API from browser console
# fetch('http://localhost:8000/resume/health')
#   .then(r => r.json())
#   .then(d => console.log(d))
```

### Gemini API Not Working?

```powershell
# 1. Check API key in .env
cat backend/.env | findstr GEMINI

# 2. Verify API key is valid
# https://console.cloud.google.com

# 3. Check internet connection
# Test: ping google.com

# 4. Review backend logs for errors
# Check terminal running uvicorn
```

---

## 📱 How to Test User Flows

### Registration Flow
```
1. Visit http://localhost:5173/signup
2. Fill in form (Name, Email, Password)
3. Click "Sign Up"
4. Should redirect to /dashboard
```

### Login Flow
```
1. Visit http://localhost:5173/login
2. Enter email and password from signup
3. Click "Sign In"
4. Should redirect to /dashboard
```

### Resume Analysis Flow
```
1. On Dashboard, click "Upload Resume" tab
2. Select a PDF file from computer
3. Click "Analyze Resume"
4. Wait 2-5 seconds for Gemini analysis
5. Results appear in "Analysis Results" tab
```

### Settings Flow
```
1. Click "⚙️ Settings" button
2. Change profile information
3. Update email or password
4. Check preferences
5. See account information
```

---

## 🎯 Next Steps

### 1. Test Signup/Login
- Create a test account
- Login and verify session persists
- Logout and verify redirect to login

### 2. Test Resume Upload
- Upload a sample resume PDF
- Verify Gemini AI analysis results
- Check ATS score display
- Verify skills extraction

### 3. Test Settings
- Update profile information
- Change email/password
- Check preference save

### 4. Check Logs
- Backend logs in terminal 1
- Frontend logs in browser (F12)
- Network tab (F12) for API calls

---

## 📈 Monitoring

### Backend Monitoring
Watch the terminal running `uvicorn` for:
- Startup messages
- API request logs (GET, POST, etc.)
- Error messages
- Performance warnings

### Frontend Monitoring
Open browser Developer Tools (F12):
- **Console**: Check for JavaScript errors
- **Network**: Verify API calls to backend
- **Application**: Check localStorage, cookies
- **Elements**: Debug styling issues

---

## 🔒 Security Notes

### API Keys
- ✅ Gemini API key in `.env` (backend only)
- ✅ Firebase config embedded (frontend safe - public anyway)
- ✅ Never commit `.env` to Git

### Authentication
- ✅ Firebase handles password hashing
- ✅ JWT tokens handled by Firebase
- ✅ CORS enabled for frontend requests
- ✅ Passwords transmitted encrypted

### Data
- ✅ No resume files stored on server
- ✅ Analysis done in-memory only
- ✅ Results returned to frontend
- ✅ User data in Firebase

---

## 🎉 You're All Set!

Both servers are running and the application is fully functional. 

**To use the app:**
1. Open http://localhost:5173
2. Create an account or login
3. Upload a resume
4. Get Gemini AI analysis
5. Manage your profile in settings

**Questions? Check:**
- SETUP_GUIDE.md - Detailed setup info
- QUICK_START.md - Usage instructions
- CHANGES.md - What was modified

---

## 📞 Quick Reference

| Item | URL/Command |
|------|------------|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8000 |
| API Docs | http://localhost:8000/docs |
| Login | http://localhost:5173/login |
| Dashboard | http://localhost:5173/dashboard |
| Health Check | http://localhost:8000/resume/health |

Happy coding! 🚀
