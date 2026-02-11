# VidyaMitra Quick Start Guide

## 🎯 Application is Ready!

### ✅ Current Status
- **Backend**: Running on `http://localhost:8000`
- **Frontend**: Running on `http://localhost:5173`
- **Gemini AI**: Integrated and functional
- **Authentication**: Firebase setup complete

---

## 🚀 How to Use the Application

### 1. **First Time Users - Sign Up**
```
1. Open http://localhost:5173
2. Click "Sign up" on the login page
3. Enter:
   - Full Name
   - Email Address
   - Password (min 6 characters)
   - Confirm Password
4. Click "Sign Up" or use "Google Account"
5. Automatically logged in → Dashboard
```

### 2. **Returning Users - Login**
```
1. Open http://localhost:5173/login
2. Enter email and password
3. Click "Sign In" or use Google
4. Redirected to Dashboard
```

### 3. **Upload & Analyze Resume**
```
1. On Dashboard, click "Upload Resume" tab
2. Select your PDF resume file
3. Click "Analyze Resume"
4. Wait for Gemini AI analysis (usually 2-5 seconds)
5. View Results tab with:
   - ATS Score (0-100%)
   - Detected Skills
   - Issues Found
   - Recommendations
   - Job Roles
   - Job Search Links
```

### 4. **Manage Settings**
```
1. Click "⚙️ Settings" button in header
2. Three tabs available:
   - Profile: Update display name
   - Security: Change email/password
   - Preferences: Configure notifications
```

### 5. **Logout**
```
1. Click "🚪 Logout" button in header OR
2. Go to Settings → Logout section
3. Redirected to login page
```

---

## 📊 Features Explained

### ATS Analysis
- **What**: Analyzes your resume structure for Applicant Tracking Systems
- **Why**: Most companies use ATS, high score = better chance of review
- **Score**: 0-100%, aim for 75%+

### Detected Skills
- Automatically extracted from your resume
- Matches against 100+ common tech/professional skills
- Shows what employers will see

### Issues
- Missing important sections
- Formatting problems
- Content gaps

### Improvements
- Specific suggestions from Gemini AI
- Better wording options
- Additional sections to add

### Job Roles
- Based on your detected skills
- Suitable career paths
- Role-specific recommendations

### Job Links
- Direct Google search for jobs matching your skills
- Opens in new tab for easy apply

---

## 🔐 Authentication Details

### How It Works
1. Firebase handles all authentication
2. No password is stored in our database
3. Firebase encrypts all data
4. Session persists across browser refreshed
5. Auto-logout when closing browser

### Login Methods
**Email/Password:**
- Create new account with email
- Login with same credentials
- Can change password anytime

**Google OAuth:**
- Click Google button
- Use existing Gmail account
- Faster login, no password needed

---

## 📝 Test Accounts (Optional)

You can use these accounts to test:
```
Email: test@vidyamitra.com
Password: Test@123456
```

Or create your own!

---

## 🐛 Common Issues & Solutions

### Problem: "Invalid credentials" on login
- **Solution**: Check email spelling, password is case-sensitive
- **Alternative**: Use "Sign up" to create new account

### Problem: Resume upload fails
- **Solution**: Ensure file is valid PDF (try opening in Acrobat)
- **Solution**: File size should be < 10MB
- **Solution**: Try different PDF or re-save as new PDF

### Problem: Gemini analysis shows error
- **Solution**: Check internet connection
- **Solution**: API key might be invalid (contact admin)
- **Solution**: Try uploading different resume

### Problem: Can't login after signup
- **Solution**: Clear browser cache (Ctrl+Shift+Delete)
- **Solution**: Try incognito/private window
- **Solution**: Wait 30 seconds and try again

### Problem: Settings won't save
- **Solution**: Ensure you're logged in
- **Solution**: Check internet connection
- **Solution**: Try logout and login again

---

## 🔗 Important URLs

| Page | URL |
|------|-----|
| Login | http://localhost:5173/login |
| Signup | http://localhost:5173/signup |
| Dashboard | http://localhost:5173/dashboard |
| Settings | http://localhost:5173/settings |
| Backend API | http://localhost:8000 |
| API Docs | http://localhost:8000/docs |

---

## 📚 API Usage (for Developers)

### Resume Parse Endpoint
```bash
POST http://localhost:8000/resume/parse
Content-Type: multipart/form-data

Body: file (PDF file)

Response:
{
  "resume_score": 75,
  "skills": ["python", "react", "fastapi"],
  "issues": ["Missing experience"],
  "improvements": ["Add metrics"],
  "recommended_roles": ["Developer"],
  "job_links": ["https://..."]
}
```

### Health Check
```bash
GET http://localhost:8000/resume/health

Response:
{
  "status": "healthy",
  "service": "resume-analyzer",
  "version": "1.0.0"
}
```

---

## 🎨 UI/UX Features

### Design Elements
- Glassmorphic cards (modern frosted glass effect)
- Gradient backgrounds (purple to violet)
- Smooth animations and transitions
- Fully responsive (works on mobile/tablet/desktop)
- Dark mode compatible

### Accessibility
- Clear labels on all inputs
- Error messages are descriptive
- All buttons have hover effects
- Keyboard navigation supported

---

## 🔄 Workflow Diagram

```
User → Login/Signup → Firebase Auth
                ↓
            Dashboard
                ↓
        Upload PDF Resume
                ↓
        Gemini AI Analysis
                ↓
        View Results (Score, Skills, Issues, Improvements)
                ↓
        Settings (Update Profile, Security, Preferences)
                ↓
        Logout
```

---

## 💾 Data Storage

### What's Stored
- **Firebase Auth**: Email, password hash
- **User Display Name**: Profile information
- **Session**: Automatic, Firebase managed

### What's NOT Stored
- Resume files (processed on-the-fly)
- Analysis results (can be re-generated)
- Job search history

### Privacy
- All data is encrypted
- No sharing with third parties
- Can delete account anytime

---

## 🚀 Performance Tips

1. **Upload Resume**: Should complete in 2-5 seconds
2. **Clear Cache**: Occasionally clear browser cache for updates
3. **Check Connection**: Ensure stable internet for smooth operation
4. **File Size**: Keep resumes under 10MB for fast processing

---

## 📞 Support

If you encounter issues:
1. Check the SETUP_GUIDE.md for detailed setup
2. Verify both servers are running
3. Check browser console (F12 → Console tab) for errors
4. Test with different resume file
5. Clear browser cache and restart

---

## 🎓 What's Next?

After analyzing your resume:
1. **Apply fixes**: Update your resume with suggestions
2. **Re-upload**: See improvement in ATS score
3. **Apply for jobs**: Use recommended roles and job links
4. **Share profile**: (Future feature) Share with recruiters
5. **Track progress**: (Future feature) See score history

---

Welcome to VidyaMitra! Good luck with your resume optimization! 🚀
