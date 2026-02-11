import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8000").replace(/\/$/, "");
const MAX_FILE_SIZE_MB = 5;
const HISTORY_KEY = "vidyamitra_resume_history";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState("upload");
  const [dragActive, setDragActive] = useState(false);
  const [analysisHistory, setAnalysisHistory] = useState([]);
  const [copyStatus, setCopyStatus] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate("/login");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) setAnalysisHistory(parsed);
    } catch {
      setAnalysisHistory([]);
    }
  }, []);

  const validateAndSetFile = (selectedFile) => {
    if (!selectedFile) return;

    const isPdfType =
      selectedFile.type === "application/pdf" ||
      selectedFile.name.toLowerCase().endsWith(".pdf");

    if (!isPdfType) {
      alert("Please upload only a PDF file.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      alert(`File is too large. Max size is ${MAX_FILE_SIZE_MB} MB.`);
      return;
    }

    setFile(selectedFile);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (err) {
      alert("Logout failed");
    }
  };

  const handleFileUpload = (e) => {
    validateAndSetFile(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    validateAndSetFile(e.dataTransfer.files?.[0]);
  };

  const saveToHistory = (analysisData) => {
    const item = {
      id: Date.now(),
      fileName: file?.name || "resume.pdf",
      score: analysisData?.resume_score ?? 0,
      createdAt: new Date().toISOString(),
      data: analysisData,
    };
    const nextHistory = [item, ...analysisHistory].slice(0, 5);
    setAnalysisHistory(nextHistory);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
  };

  const downloadReport = () => {
    if (!result) return;
    const fileName = `resume-analysis-${Date.now()}.json`;
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyImprovements = async () => {
    const improvements = result?.improvements || [];
    if (!improvements.length) return;
    const text = improvements.map((item, idx) => `${idx + 1}. ${item}`).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("Copied");
      setTimeout(() => setCopyStatus(""), 1500);
    } catch {
      setCopyStatus("Copy failed");
      setTimeout(() => setCopyStatus(""), 1500);
    }
  };

  const handleAnalyzeResume = async () => {
    if (!file) {
      alert("Please select a PDF file");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(`${API_BASE_URL}/resume/parse`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (response.data?.error) {
        throw new Error(response.data.error);
      }
      setResult(response.data);
      saveToHistory(response.data);
      setActiveTab("results");
    } catch (error) {
      const backendMessage =
        error?.response?.data?.detail ||
        error?.response?.data?.error ||
        error.message;
      alert(`Error analyzing resume: ${backendMessage}`);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.logo}>🎓 VidyaMitra</h1>
          <div style={styles.userSection}>
            <span style={styles.userName}>👤 {user.displayName || user.email.split('@')[0]}</span>
            <button 
              style={styles.settingsBtn}
              onClick={() => navigate("/settings")}
            >
              ⚙️ Settings
            </button>
            <button 
              style={styles.logoutBtn}
              onClick={handleLogout}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.tabsContainer}>
          <button
            style={{
              ...styles.tabBtn,
              borderBottom: activeTab === "upload" ? "3px solid #667eea" : "none",
              color: activeTab === "upload" ? "#000000" : "#000000"
            }}
            onClick={() => setActiveTab("upload")}
          >
             Upload Resume
          </button>
          {result && (
            <button
              style={{
                ...styles.tabBtn,
                borderBottom: activeTab === "results" ? "3px solid #667eea" : "none",
                color: activeTab === "results" ? "#000000" : "#000000"
              }}
              onClick={() => setActiveTab("results")}
            >
               Analysis Results
            </button>
          )}
        </div>

        {/* Upload Tab */}
        {activeTab === "upload" && (
          <div style={styles.uploadSection}>
            <div style={styles.uploadCard}>
              <div style={styles.uploadIcon}>📄</div>
              <h2 style={styles.cardTitle}>Upload Your Resume</h2>
              <p style={styles.cardSubtitle}>Powered by Gemini AI - Get instant ATS analysis</p>

              <div style={styles.fileInputWrapper}>
                <label htmlFor="fileInput" style={styles.fileLabel}>
                  <div
                    style={{
                      ...styles.dragDrop,
                      ...(dragActive ? styles.dragDropActive : {})
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                  >
                    📁 Click to upload or drag & drop PDF here
                  </div>
                </label>
                <input
                  id="fileInput"
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  style={styles.fileInput}
                />
              </div>

              {file && (
                <div style={styles.selectedFile}>
                  <p style={styles.fileName}>✓ {file.name}</p>
                  <p style={styles.fileSize}>Size: {(file.size / 1024).toFixed(2)} KB</p>
                  <button
                    style={styles.clearFileBtn}
                    onClick={() => setFile(null)}
                  >
                    Remove file
                  </button>
                </div>
              )}

              <button
                onClick={handleAnalyzeResume}
                disabled={!file || loading}
                style={{
                  ...styles.analyzeBtn,
                  opacity: !file || loading ? 0.6 : 1,
                  cursor: !file || loading ? "not-allowed" : "pointer"
                }}
              >
                {loading ? "🔄 Analyzing..." : "🚀 Analyze Resume"}
              </button>

              {analysisHistory.length > 0 && (
                <div style={styles.historyCard}>
                  <h3 style={styles.historyTitle}>Recent Analysis</h3>
                  <div style={styles.historyList}>
                    {analysisHistory.map((item) => (
                      <button
                        key={item.id}
                        style={styles.historyItem}
                        onClick={() => {
                          setResult(item.data);
                          setActiveTab("results");
                        }}
                      >
                        <span>{item.fileName}</span>
                        <span>{item.score}%</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Results Tab */}
        {activeTab === "results" && result && (
          <div style={styles.resultsSection}>
            <div style={styles.scoreCard}>
              <h3 style={styles.scoreLabel}>ATS Score</h3>
              <div style={styles.scoreValue}>{result.resume_score}%</div>
              <div style={styles.scoreBar}>
                <div style={{...styles.scoreProgress, width: `${result.resume_score}%`}}></div>
              </div>
              <div style={styles.resultActions}>
                <button style={styles.secondaryBtn} onClick={downloadReport}>Download Report</button>
                <button style={styles.secondaryBtn} onClick={copyImprovements}>Copy Improvements</button>
                {copyStatus && <span style={styles.copyStatus}>{copyStatus}</span>}
              </div>
            </div>

            {result.skills && result.skills.length > 0 && (
              <div style={styles.resultCard}>
                <h3 style={styles.resultTitle}>🛠️ Detected Skills</h3>
                <div style={styles.skillsContainer}>
                  {result.skills.map((skill, idx) => (
                    <span key={idx} style={styles.skillBadge}>{skill}</span>
                  ))}
                </div>
              </div>
            )}

            {result.issues && result.issues.length > 0 && (
              <div style={styles.resultCard}>
                <h3 style={styles.resultTitle}>⚠️ Issues Found</h3>
                <ul style={styles.issuelist}>
                  {result.issues.map((issue, idx) => (
                    <li key={idx} style={styles.issueItem}>{issue}</li>
                  ))}
                </ul>
              </div>
            )}

            {result.improvements && result.improvements.length > 0 && (
              <div style={styles.resultCard}>
                <h3 style={styles.resultTitle}>💡 Recommended Improvements</h3>
                <ul style={styles.improvementList}>
                  {result.improvements.slice(0, 5).map((imp, idx) => (
                    <li key={idx} style={styles.improvementItem}>{imp}</li>
                  ))}
                </ul>
              </div>
            )}

            {result.recommended_roles && result.recommended_roles.length > 0 && (
              <div style={styles.resultCard}>
                <h3 style={styles.resultTitle}>🎯 Recommended Roles</h3>
                <div style={styles.rolesContainer}>
                  {result.recommended_roles.slice(0, 6).map((role, idx) => (
                    <div key={idx} style={styles.roleBadge}>{role}</div>
                  ))}
                </div>
              </div>
            )}

            {result.job_links && result.job_links.length > 0 && (
              <div style={styles.resultCard}>
                <h3 style={styles.resultTitle}>🔗 Related Job Opportunities</h3>
                <div style={styles.jobLinksContainer}>
                  {result.job_links.slice(0, 5).map((link, idx) => (
                    <a 
                      key={idx}
                      href={link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={styles.jobLink}
                    >
                      View Job Listings →
                    </a>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => {
                setActiveTab("upload");
                setFile(null);
                setResult(null);
              }}
              style={styles.uploadAgainBtn}
            >
              📤 Upload Another Resume
            </button>
          </div>
        )}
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
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  userName: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: '14px',
    fontWeight: '500'
  },
  settingsBtn: {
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
  logoutBtn: {
    padding: '8px 16px',
    background: 'rgba(239, 68, 68, 0.3)',
    color: '#ffffff',
    border: '1px solid rgba(239, 68, 68, 0.5)',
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
    minHeight: 'calc(100vh - 78px)',
    boxSizing: 'border-box'
  },
  tabsContainer: {
    display: 'flex',
    gap: '30px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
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
    transition: '0.3s',
    borderBottom: 'none'
  },
  uploadSection: {
    paddingBottom: '40px'
  },
  uploadCard: {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    padding: '40px',
    textAlign: 'center',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
  },
  uploadIcon: {
    fontSize: '60px',
    marginBottom: '20px'
  },
  cardTitle: {
    color: '#1f2937',
    fontSize: '28px',
    fontWeight: '700',
    margin: '10px 0'
  },
  cardSubtitle: {
    color: '#6b7280',
    fontSize: '14px',
    margin: '5px 0 30px 0'
  },
  fileInputWrapper: {
    marginBottom: '30px'
  },
  fileLabel: {
    display: 'block',
    cursor: 'pointer'
  },
  dragDrop: {
    padding: '40px',
    border: '2px dashed #667eea',
    borderRadius: '12px',
    background: 'rgba(102, 126, 234, 0.05)',
    color: '#667eea',
    fontSize: '15px',
    fontWeight: '500',
    transition: '0.3s'
  },
  dragDropActive: {
    background: 'rgba(102, 126, 234, 0.12)',
    borderColor: '#4f46e5'
  },
  fileInput: {
    display: 'none'
  },
  selectedFile: {
    marginTop: '20px',
    padding: '15px',
    background: 'rgba(34, 197, 94, 0.1)',
    borderRadius: '8px',
    border: '1px solid rgba(34, 197, 94, 0.3)'
  },
  fileName: {
    color: '#16a34a',
    fontWeight: '600',
    margin: '5px 0'
  },
  fileSize: {
    color: '#6b7280',
    fontSize: '12px',
    margin: '5px 0'
  },
  clearFileBtn: {
    padding: '6px 12px',
    background: 'transparent',
    color: '#6b7280',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '12px',
    cursor: 'pointer'
  },
  analyzeBtn: {
    padding: '12px 40px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: '0.3s',
    marginTop: '20px'
  },
  resultsSection: {
    paddingBottom: '40px'
  },
  scoreCard: {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    padding: '40px',
    textAlign: 'center',
    marginBottom: '20px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
  },
  scoreLabel: {
    color: '#6b7280',
    fontSize: '14px',
    fontWeight: '600',
    margin: '0 0 10px 0'
  },
  scoreValue: {
    color: '#667eea',
    fontSize: '48px',
    fontWeight: '800',
    margin: '10px 0'
  },
  scoreBar: {
    height: '12px',
    background: '#e5e7eb',
    borderRadius: '10px',
    overflow: 'hidden',
    marginTop: '20px'
  },
  scoreProgress: {
    height: '100%',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
    transition: 'width 0.3s'
  },
  resultActions: {
    marginTop: '16px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap'
  },
  secondaryBtn: {
    padding: '8px 12px',
    background: '#f3f4f6',
    color: '#374151',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  copyStatus: {
    color: '#16a34a',
    fontSize: '12px',
    fontWeight: '600'
  },
  resultCard: {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    padding: '30px',
    marginBottom: '20px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
  },
  resultTitle: {
    color: '#1f2937',
    fontSize: '18px',
    fontWeight: '700',
    marginBottom: '15px'
  },
  skillsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px'
  },
  skillBadge: {
    padding: '8px 16px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#ffffff',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '500'
  },
  issuelist: {
    listStylePosition: 'inside',
    margin: 0,
    padding: 0
  },
  issueItem: {
    padding: '10px 0',
    color: '#d32f2f',
    borderBottom: '1px solid rgba(211, 47, 47, 0.1)',
    fontSize: '14px'
  },
  improvementList: {
    listStylePosition: 'inside',
    margin: 0,
    padding: 0
  },
  improvementItem: {
    padding: '10px 0',
    color: '#2e7d32',
    borderBottom: '1px solid rgba(46, 125, 50, 0.1)',
    fontSize: '14px'
  },
  rolesContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px'
  },
  roleBadge: {
    padding: '10px 16px',
    background: 'rgba(102, 126, 234, 0.1)',
    color: '#667eea',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '500',
    border: '1px solid #667eea'
  },
  jobLinksContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  jobLink: {
    padding: '12px 16px',
    background: 'rgba(102, 126, 234, 0.05)',
    color: '#667eea',
    textDecoration: 'none',
    borderRadius: '8px',
    fontWeight: '500',
    borderLeft: '4px solid #667eea',
    transition: '0.3s'
  },
  uploadAgainBtn: {
    padding: '12px 30px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '20px'
  },
  historyCard: {
    marginTop: '20px',
    background: '#f8fafc',
    borderRadius: '10px',
    border: '1px solid #e2e8f0',
    padding: '12px',
    textAlign: 'left'
  },
  historyTitle: {
    margin: '0 0 10px 0',
    fontSize: '14px',
    color: '#1f2937'
  },
  historyList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  historyItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    background: '#ffffff',
    padding: '8px 10px',
    fontSize: '12px',
    color: '#374151',
    cursor: 'pointer'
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
