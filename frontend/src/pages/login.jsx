import { auth } from "../firebase";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword
} from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const googleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate("/dashboard");
    } catch (err) {
      setError("Google login failed");
    }
  };

  const emailLogin = async () => {
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      if (err.code === "auth/user-not-found") {
        setError("User not found. Please sign up first");
      } else if (err.code === "auth/wrong-password") {
        setError("Incorrect password");
      } else {
        setError("Invalid credentials");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* GLOW EFFECTS - Matching the Signup aesthetic */}
      <div className="liquid-bg" style={{ 
        top: '-10%', 
        left: '5%', 
        width: '600px', 
        height: '600px', 
        background: 'radial-gradient(circle, rgba(99,102,241,0.8) 0%, rgba(99,102,241,0) 70%)' 
      }}></div>
      
      <div className="liquid-bg" style={{ 
        bottom: '0%', 
        right: '10%', 
        width: '500px', 
        height: '500px', 
        background: 'radial-gradient(circle, rgba(236,72,153,0.6) 0%, rgba(236,72,153,0) 70%)' 
      }}></div>

      <div style={styles.glassCard}>
        <div style={styles.headerSec}>
          <div style={styles.logo}>VidyaMitra</div>
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.subtitle}>Enter your credentials to access your dashboard</p>
        </div>

        {error && <div style={styles.errorBox}>{error}</div>}

        <div style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="sritan@nexusai.com"
              style={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              style={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            style={{...styles.loginBtn, opacity: loading ? 0.7 : 1}} 
            onClick={emailLogin}
            disabled={loading}
          >
            {loading ? "Authenticating..." : "Sign In"}
          </button>

          <div style={styles.divider}>
            <span style={styles.dividerLine}></span>
            <span style={styles.dividerText}>OR SIGN IN WITH</span>
            <span style={styles.dividerLine}></span>
          </div>

          <button style={styles.googleBtn} onClick={googleLogin}>
            <img 
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/action/google.svg" 
              alt="Google" 
              style={{ width: '18px', marginRight: '10px' }} 
            />
            Continue with Google
          </button>
        </div>
        
        <p style={styles.footerText}>
          Don't have an account? <span style={styles.link} onClick={() => navigate("/signup")}>Create one now</span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: '100vw',
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0a0f1e', // Matches Cyber/Python Dashboard base
    position: 'relative',
    overflow: 'hidden',
    margin: 0,
    padding: 0,
    fontFamily: "'Inter', sans-serif",
  },
  glassCard: {
    background: 'rgba(255, 255, 255, 0.03)',
    backdropFilter: 'blur(40px) saturate(180%)',
    borderRadius: '32px',
    padding: '45px',
    width: '90%',
    maxWidth: '440px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    zIndex: 10,
    textAlign: 'center',
    color: '#fff'
  },
  headerSec: { marginBottom: '30px' },
  logo: {
    fontSize: '32px',
    fontWeight: '900',
    color: '#818cf8',
    marginBottom: '8px',
    letterSpacing: '-1.5px'
  },
  title: { fontSize: '26px', fontWeight: '700', margin: '0', letterSpacing: '-0.5px' },
  subtitle: { color: '#94a3b8', fontSize: '14px', marginTop: '8px', lineHeight: '1.5' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  inputGroup: { display: 'flex', flexDirection: 'column', textAlign: 'left', gap: '8px' },
  label: { 
    color: '#94a3b8', 
    fontSize: '12px', 
    fontWeight: '600', 
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginLeft: '4px' 
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    color: "white",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  loginBtn: {
    padding: "16px",
    borderRadius: "14px",
    border: "none",
    background: "#6366f1",
    color: "white",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
    boxShadow: "0 10px 15px -3px rgba(99, 102, 241, 0.4)",
    marginTop: "10px"
  },
  divider: { display: "flex", alignItems: "center", margin: "15px 0" },
  dividerLine: { flex: 1, height: "1px", background: "rgba(255,255,255,0.1)" },
  dividerText: { color: '#64748b', fontSize: '11px', fontWeight: '800', padding: '0 15px', letterSpacing: '1.5px' },
  googleBtn: {
    padding: "14px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    color: "white",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "background 0.3s ease",
    fontSize: '14px'
  },
  footerText: { marginTop: "30px", fontSize: "14px", color: "#94a3b8" },
  link: { color: '#818cf8', cursor: 'pointer', fontWeight: '600', marginLeft: '5px' },
  errorBox: {
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    color: '#f87171',
    padding: '12px',
    borderRadius: '12px',
    marginBottom: '20px',
    fontSize: '13px',
    fontWeight: '500'
  }
};