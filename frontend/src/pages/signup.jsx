import React, { useState } from "react";
import { auth } from "../firebase";
import {
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const googleSignup = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate("/dashboard");
    } catch (err) {
      setError("Google signup failed");
    }
  };

  const emailSignup = async () => {
    setError("");
    setLoading(true);

    if (!email || !password || !confirmPassword || !name) {
      setError("All fields are required");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* GLOW EFFECTS - Using gradients instead of solid colors to fix the "square" issue */}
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
          <h2 style={styles.title}>Join the Elite</h2>
          <p style={styles.subtitle}>Supercharge your career with AI-driven insights</p>
        </div>

        {error && <div style={styles.errorBox}>{error}</div>}

        <div style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              placeholder="Sritan Vesangi"
              style={styles.input}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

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

          <div style={styles.flexRow}>
            <div style={{...styles.inputGroup, flex: 1}}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                style={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div style={{...styles.inputGroup, flex: 1}}>
              <label style={styles.label}>Confirm</label>
              <input
                type="password"
                placeholder="••••••••"
                style={styles.input}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            style={{...styles.signupBtn, opacity: loading ? 0.7 : 1}} 
            onClick={emailSignup}
            disabled={loading}
          >
            {loading ? "Creating Profile..." : "Create Free Account"}
          </button>

          <div style={styles.divider}>
            <span style={styles.dividerLine}></span>
            <span style={styles.dividerText}>OR SIGN UP WITH</span>
            <span style={styles.dividerLine}></span>
          </div>

          <button style={styles.googleBtn} onClick={googleSignup}>
            <img 
              src="components/Diseno-sin-titulo-9-removebg-preview.png" 
              alt="Google" 
              style={{ width: '18px', marginRight: '10px' }} 
            />
            Continue with Google
          </button>
        </div>
        
        <p style={styles.footerText}>
          Part of the community? <span style={styles.link} onClick={() => navigate("/login")}>Sign in instead</span>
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
    background: '#0a0f1e',
    position: 'relative',
    overflow: 'hidden',
    margin: 0,
    padding: 0
  },
  glassCard: {
    background: 'rgba(255, 255, 255, 0.03)',
    backdropFilter: 'blur(40px) saturate(150%)',
    borderRadius: '32px',
    padding: '40px',
    width: '90%',
    maxWidth: '440px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    zIndex: 10,
    textAlign: 'center',
    color: '#fff'
  },
  headerSec: { marginBottom: '30px' },
  logo: { fontSize: '32px', fontWeight: '900', color: '#818cf8', marginBottom: '8px' },
  title: { fontSize: '26px', fontWeight: '700', margin: '0' },
  subtitle: { color: '#94a3b8', fontSize: '14px', marginTop: '8px' },
  form: { display: 'flex', flexDirection: 'column', gap: '18px' },
  flexRow: { display: 'flex', gap: '15px' },
  inputGroup: { display: 'flex', flexDirection: 'column', textAlign: 'left', gap: '8px' },
  label: { color: '#94a3b8', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase' },
  input: {
    padding: '14px 16px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.05)',
    color: '#ffffff',
    fontSize: '14px',
    outline: 'none'
  },
  signupBtn: {
    padding: '16px',
    background: '#6366f1',
    color: '#fff',
    border: 'none',
    borderRadius: '14px',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 10px 15px rgba(99, 102, 241, 0.3)'
  },
  divider: { display: 'flex', alignItems: 'center', margin: '15px 0' },
  dividerLine: { height: '1px', flex: 1, background: 'rgba(255, 255, 255, 0.1)' },
  dividerText: { color: '#64748b', fontSize: '11px', padding: '0 15px' },
  googleBtn: {
    padding: '14px',
    background: 'rgba(255, 255, 255, 0.05)',
    color: '#fff',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '14px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer'
  },
  footerText: { color: '#94a3b8', fontSize: '14px', marginTop: '30px' },
  link: { color: '#818cf8', cursor: 'pointer', fontWeight: '600', marginLeft: '5px' },
  errorBox: {
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    color: '#f87171',
    padding: '12px',
    borderRadius: '12px',
    marginBottom: '20px',
    fontSize: '13px'
  }
};