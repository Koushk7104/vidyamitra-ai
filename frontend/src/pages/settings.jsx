import { auth } from "../firebase";
import { signOut, updateProfile, updateEmail, updatePassword } from "firebase/auth";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const [user, setUser] = useState(null);
  const [displayName, setDisplayName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("profile");
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setDisplayName(currentUser.displayName || "");
        setNewEmail(currentUser.email || "");
      } else {
        navigate("/login");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleUpdateProfile = async () => {
    setLoading(true);
    setError("");
    setMessage("");
    try {
      if (user && displayName) {
        await updateProfile(user, { displayName });
        setMessage("Profile updated successfully!");
      }
    } catch (err) {
      setError("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateEmail = async () => {
    if (!newEmail) {
      setError("Email is required");
      return;
    }
    setLoading(true);
    setError("");
    setMessage("");
    try {
      if (user) {
        await updateEmail(user, newEmail);
        setMessage("Email updated successfully!");
      }
    } catch (err) {
      if (err.code === "auth/requires-recent-login") {
        setError("Please logout and login again, then try updating email");
      } else {
        setError("Failed to update email: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (!newPassword || !confirmPassword) {
      setError("Both password fields are required");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    setError("");
    setMessage("");
    try {
      if (user) {
        await updatePassword(user, newPassword);
        setMessage("Password updated successfully!");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch (err) {
      if (err.code === "auth/requires-recent-login") {
        setError("Please logout and login again, then try updating password");
      } else {
        setError("Failed to update password: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (err) {
      setError("Logout failed");
    }
  };

  if (!user) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.logo}>🎓 VidyaMitra</h1>
          <button 
            style={styles.backBtn}
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.settingsCard}>
          <h2 style={styles.pageTitle}>⚙️ Account Settings</h2>

          {/* Tabs */}
          <div style={styles.tabsContainer}>
            <button
              style={{
                ...styles.tabBtn,
                borderBottom: activeTab === "profile" ? "3px solid #667eea" : "none",
                color: activeTab === "profile" ? "#667eea" : "#8b8b8b"
              }}
              onClick={() => setActiveTab("profile")}
            >
              👤 Profile
            </button>
            <button
              style={{
                ...styles.tabBtn,
                borderBottom: activeTab === "security" ? "3px solid #667eea" : "none",
                color: activeTab === "security" ? "#667eea" : "#8b8b8b"
              }}
              onClick={() => setActiveTab("security")}
            >
              🔒 Security
            </button>
            <button
              style={{
                ...styles.tabBtn,
                borderBottom: activeTab === "preferences" ? "3px solid #667eea" : "none",
                color: activeTab === "preferences" ? "#667eea" : "#8b8b8b"
              }}
              onClick={() => setActiveTab("preferences")}
            >
              ⚙️ Preferences
            </button>
          </div>

          {/* Messages */}
          {error && <div style={styles.errorBox}>{error}</div>}
          {message && <div style={styles.successBox}>{message}</div>}

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div style={styles.tabContent}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Display Name</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  style={styles.input}
                  placeholder="Your name"
                />
                <button 
                  onClick={handleUpdateProfile}
                  disabled={loading}
                  style={{...styles.btn, opacity: loading ? 0.6 : 1}}
                >
                  {loading ? "Updating..." : "Update Profile"}
                </button>
              </div>

              <div style={styles.infoBox}>
                <h3 style={styles.infoTitle}>📧 Current Email</h3>
                <p style={styles.infoText}>{user.email}</p>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div style={styles.tabContent}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Change Email</label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  style={styles.input}
                  placeholder="New email address"
                />
                <button 
                  onClick={handleUpdateEmail}
                  disabled={loading}
                  style={{...styles.btn, opacity: loading ? 0.6 : 1}}
                >
                  {loading ? "Updating..." : "Update Email"}
                </button>
              </div>

              <hr style={styles.divider} />

              <div style={styles.formGroup}>
                <label style={styles.label}>Change Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  style={styles.input}
                  placeholder="New password"
                />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={styles.input}
                  placeholder="Confirm password"
                />
                <button 
                  onClick={handleUpdatePassword}
                  disabled={loading}
                  style={{...styles.btn, opacity: loading ? 0.6 : 1}}
                >
                  {loading ? "Updating..." : "Update Password"}
                </button>
              </div>

              <div style={{...styles.infoBox, background: 'rgba(239, 68, 68, 0.05)', borderLeft: '4px solid #ef4444'}}>
                <p style={styles.infoText} >
                  🔐 For security reasons, you may need to login again after changing your email or password.
                </p>
              </div>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === "preferences" && (
            <div style={styles.tabContent}>
              <div style={styles.preferenceBox}>
                <h3 style={styles.preferenceTitle}>🔔 Notifications</h3>
                <label style={styles.checkbox}>
                  <input type="checkbox" defaultChecked style={styles.checkboxInput} />
                  <span>Email me about resume analysis results</span>
                </label>
                <label style={styles.checkbox}>
                  <input type="checkbox" defaultChecked style={styles.checkboxInput} />
                  <span>Get job recommendations based on my skills</span>
                </label>
              </div>

              <div style={styles.preferenceBox}>
                <h3 style={styles.preferenceTitle}>📋 Analysis Settings</h3>
                <label style={styles.checkbox}>
                  <input type="checkbox" defaultChecked style={styles.checkboxInput} />
                  <span>Use AI-powered Gemini analysis (Recommended)</span>
                </label>
                <label style={styles.checkbox}>
                  <input type="checkbox" defaultChecked style={styles.checkboxInput} />
                  <span>Show improvement suggestions</span>
                </label>
              </div>

              <div style={styles.preferenceBox}>
                <h3 style={styles.preferenceTitle}>🎯 Privacy</h3>
                <label style={styles.checkbox}>
                  <input type="checkbox" style={styles.checkboxInput} />
                  <span>Allow data sharing for resume optimization improvements</span>
                </label>
              </div>

              <button 
                style={{...styles.btn, marginTop: '20px'}}
                onClick={() => setMessage("Preferences will be saved automatically")}
              >
                💾 Save Preferences
              </button>
            </div>
          )}

          {/* Logout Section */}
          <div style={styles.logoutSection}>
            <button 
              onClick={handleLogout}
              style={styles.logoutBtn}
            >
              🚪 Logout
            </button>
            <p style={styles.logoutText}>You'll be logged out of all sessions</p>
          </div>
        </div>

        {/* Account Info Card */}
        <div style={styles.accountCard}>
          <h3 style={styles.cardTitle}>📱 Account Information</h3>
          <div style={styles.accountInfo}>
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Email:</span>
              <span style={styles.infoValue}>{user.email}</span>
            </div>
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Name:</span>
              <span style={styles.infoValue}>{user.displayName || "Not set"}</span>
            </div>
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Account Type:</span>
              <span style={styles.infoValue}>Email/Password</span>
            </div>
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Joined:</span>
              <span style={styles.infoValue}>{new Date(user.metadata?.creationTime).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: '100vw',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    overflowX: 'hidden'
  },
  header: {
    background: 'rgba(0, 0, 0, 0.1)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '15px 0',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  headerContent: {
    width: '100%',
    maxWidth: '100%',
    margin: 0,
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxSizing: 'border-box'
  },
  logo: {
    color: '#ffffff',
    fontSize: '24px',
    fontWeight: '700',
    margin: 0
  },
  backBtn: {
    padding: '8px 16px',
    background: 'rgba(255, 255, 255, 0.2)',
    color: '#ffffff',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '13px',
    transition: '0.3s'
  },
  mainContent: {
    width: '100%',
    maxWidth: '100%',
    margin: 0,
    padding: '32px 24px',
    display: 'grid',
    gridTemplateColumns: '1fr 350px',
    gap: '20px',
    minHeight: 'calc(100vh - 78px)',
    boxSizing: 'border-box'
  },
  settingsCard: {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    padding: '40px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
  },
  pageTitle: {
    color: '#1f2937',
    fontSize: '28px',
    fontWeight: '700',
    marginBottom: '30px'
  },
  tabsContainer: {
    display: 'flex',
    gap: '30px',
    borderBottom: '1px solid #e5e7eb',
    marginBottom: '30px'
  },
  tabBtn: {
    padding: '12px 0',
    background: 'none',
    color: '#8b8b8b',
    border: 'none',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: '0.3s'
  },
  tabContent: {
    minHeight: '300px'
  },
  formGroup: {
    marginBottom: '30px'
  },
  label: {
    display: 'block',
    color: '#374151',
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '8px'
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    fontSize: '14px',
    marginBottom: '12px',
    boxSizing: 'border-box',
    transition: '0.3s'
  },
  btn: {
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: '0.3s'
  },
  infoBox: {
    padding: '16px',
    background: 'rgba(102, 126, 234, 0.05)',
    border: '1px solid rgba(102, 126, 234, 0.2)',
    borderRadius: '8px',
    marginTop: '20px'
  },
  infoTitle: {
    color: '#374151',
    fontSize: '13px',
    fontWeight: '600',
    margin: '0 0 8px 0'
  },
  infoText: {
    color: '#6b7280',
    fontSize: '14px',
    margin: 0
  },
  divider: {
    border: 'none',
    borderTop: '1px solid #e5e7eb',
    margin: '30px 0'
  },
  preferenceBox: {
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '1px solid #e5e7eb'
  },
  preferenceTitle: {
    color: '#1f2937',
    fontSize: '16px',
    fontWeight: '700',
    marginBottom: '15px'
  },
  checkbox: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px',
    cursor: 'pointer',
    color: '#374151',
    fontSize: '14px'
  },
  checkboxInput: {
    marginRight: '10px',
    cursor: 'pointer',
    width: '16px',
    height: '16px'
  },
  errorBox: {
    padding: '12px 16px',
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    color: '#dc2626',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '13px'
  },
  successBox: {
    padding: '12px 16px',
    background: 'rgba(34, 197, 94, 0.1)',
    border: '1px solid rgba(34, 197, 94, 0.3)',
    color: '#15803d',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '13px'
  },
  logoutSection: {
    marginTop: '40px',
    paddingTop: '30px',
    borderTop: '1px solid #e5e7eb',
    textAlign: 'center'
  },
  logoutBtn: {
    padding: '12px 30px',
    background: 'rgba(239, 68, 68, 0.1)',
    color: '#dc2626',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: '0.3s'
  },
  logoutText: {
    color: '#6b7280',
    fontSize: '12px',
    margin: '10px 0 0 0'
  },
  accountCard: {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
    height: 'fit-content'
  },
  cardTitle: {
    color: '#1f2937',
    fontSize: '16px',
    fontWeight: '700',
    marginBottom: '20px'
  },
  accountInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    paddingBottom: '12px',
    borderBottom: '1px solid #e5e7eb',
    fontSize: '13px'
  },
  infoLabel: {
    fontWeight: '600',
    color: '#374151'
  },
  infoValue: {
    color: '#6b7280'
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#ffffff',
    fontSize: '18px',
    fontWeight: '600'
  }
};
