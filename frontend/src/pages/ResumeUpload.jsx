import React, { useState } from "react";
import api from "../api/api";

export default function NexusDashboard() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadResume = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await api.post("/resume/parse", formData);
      setResult(res.data);
    } catch (err) {
      alert("Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const templates = [
    { id: 1, name: "Cyber Sentinel", color: "#10b981", icon: "🛡️", desc: "Best for Security roles" },
    { id: 2, name: "Modern Minimal", color: "#6366f1", icon: "📊", desc: "Clean & High-ATS" },
    { id: 3, name: "Executive Suite", color: "#f59e0b", icon: "💼", desc: "Senior Management" },
  ];

  // Hero / Landing State
  if (!result) {
    return (
      <div style={styles.heroWrapper}>
        {/* GLOW EFFECTS - Integrated from Signup UI */}
        <div className="liquid-bg" style={{ 
          top: '-10%', left: '5%', width: '600px', height: '600px', 
          background: 'radial-gradient(circle, rgba(99,102,241,0.8) 0%, rgba(99,102,241,0) 70%)' 
        }}></div>
        <div className="liquid-bg" style={{ 
          bottom: '0%', right: '10%', width: '500px', height: '500px', 
          background: 'radial-gradient(circle, rgba(236,72,153,0.6) 0%, rgba(236,72,153,0) 70%)' 
        }}></div>

        <div style={styles.glassContainer}>
          <div style={styles.badge}>Powered by NexusAI</div>
          <h1 style={styles.heroTitle}>The Future of <span style={{color: '#818cf8'}}>Career Building</span></h1>
          <p style={styles.heroSubtitle}>Upload your resume for deep-scan analysis, ATS scoring, and live job matching.</p>
          
          <div style={styles.uploadBox}>
            <input 
              type="file" 
              id="resume-upload" 
              style={{display: 'none'}} 
              onChange={(e) => setFile(e.target.files[0])} 
            />
            <label htmlFor="resume-upload" style={styles.dropZone}>
              {file ? `📄 ${file.name} selected` : "Drop resume here or click to browse"}
            </label>
            <button 
              onClick={uploadResume} 
              style={styles.mainBtn} 
              disabled={loading || !file}
            >
              {loading ? "Analyzing Skills..." : "Generate Dashboard"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard State
  return (
    <div style={styles.fullScreenApp}>
       {/* DASHBOARD BACKGROUND GLOWS */}
       <div className="liquid-bg" style={{ 
          top: '-15%', left: '20%', width: '700px', height: '700px', 
          background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, rgba(99,102,241,0) 70%)' 
        }}></div>

      <aside style={styles.sidebar}>
        <div style={styles.brand}>Nexus<span>AI</span></div>
        <nav style={styles.sideNav}>
          <div style={{...styles.navItem, color: '#818cf8', background: 'rgba(129, 140, 248, 0.1)'}}>🏠 Overview</div>
          <div style={styles.navItem}>📄 My Resume</div>
          <div style={styles.navItem}>🔍 Job Tracker</div>
          <div style={styles.navItem}>🛡️ Security Check</div>
          <div style={styles.navItem}>⚙️ Settings</div>
        </nav>
        <div style={styles.sidebarFooter}>
          <div style={styles.userTag}>VS</div>
          <div style={{fontSize: '12px'}}>Vesangi Sritan</div>
        </div>
      </aside>

      <main style={styles.contentArea}>
        <header style={styles.header}>
          <div>
            <h2 style={{margin: 0}}>Career Insights</h2>
            <p style={{color: '#94a3b8', fontSize: '14px'}}>Real-time analysis based on your latest upload.</p>
          </div>
          <button style={styles.refreshBtn} onClick={() => setResult(null)}>Upload New</button>
        </header>

        <div style={styles.grid}>
          {/* Analysis Card - Converted to Liquid Glass */}
          <div style={{...styles.card, gridColumn: 'span 8'}}>
            <h3 style={styles.cardHeader}>Resume Analysis</h3>
            <div style={styles.analysisFlex}>
              <div style={styles.scoreCircle}>
                <div style={styles.scoreText}>{result.resume_score}%</div>
                <div style={{fontSize: '12px', opacity: 0.7}}>ATS Match</div>
              </div>
              <div style={{flex: 1}}>
                <h4 style={{marginBottom: '10px', color: '#818cf8'}}>Extracted Skills</h4>
                <div style={styles.skillWrap}>
                  {result.skills.map((skill, i) => (
                    <span key={i} style={styles.skillBadge}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Templates Card - Converted to Liquid Glass */}
          <div style={{...styles.card, gridColumn: 'span 4'}}>
            <h3 style={styles.cardHeader}>Recommended Templates</h3>
            {templates.map(t => (
              <div key={t.id} style={styles.templateItem}>
                <div style={{...styles.tempIcon, background: t.color}}>{t.icon}</div>
                <div style={{flex: 1}}>
                  <div style={{fontWeight: '600', fontSize: '14px'}}>{t.name}</div>
                  <div style={{fontSize: '11px', color: '#94a3b8'}}>{t.desc}</div>
                </div>
                <button style={styles.useBtn}>Use</button>
              </div>
            ))}
          </div>

          {/* Job Feed - Darker Cards for Contrast */}
          <div style={{...styles.card, gridColumn: 'span 12'}}>
            <h3 style={styles.cardHeader}>Live Job Opportunities</h3>
            <div style={styles.jobScroll}>
              {result.skills.map((skill, i) => (
                <a 
                  key={i}
                  href={`https://www.google.com/search?q=${encodeURIComponent(skill)}+jobs`} 
                  target="_blank" 
                  rel="noreferrer"
                  style={styles.jobCard}
                >
                  <div style={styles.liveIndicator}>LIVE</div>
                  <h4>{skill} Specialist</h4>
                  <p style={{fontSize: '13px', color: '#94a3b8', margin: '5px 0'}}>Global Remote Opportunities</p>
                  <div style={styles.jobLink}>View Openings →</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

const styles = {
  heroWrapper: { height: '100vh', width: '100vw', background: '#0a0f1e', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', position: 'relative', overflow: 'hidden' },
  glassContainer: { width: '100%', maxWidth: '750px', padding: '60px', borderRadius: '32px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(30px) saturate(180%)', textAlign: 'center', zIndex: 10 },
  badge: { display: 'inline-block', padding: '6px 16px', borderRadius: '20px', background: 'rgba(129, 140, 248, 0.2)', color: '#818cf8', fontSize: '12px', fontWeight: 'bold', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' },
  heroTitle: { fontSize: '56px', fontWeight: '800', marginBottom: '20px', letterSpacing: '-2px' },
  heroSubtitle: { color: '#94a3b8', marginBottom: '40px', lineHeight: '1.6', fontSize: '18px' },
  dropZone: { display: 'block', padding: '45px', border: '2px dashed rgba(255,255,255,0.1)', borderRadius: '16px', cursor: 'pointer', marginBottom: '25px', background: 'rgba(255,255,255,0.02)', transition: '0.3s' },
  mainBtn: { width: '100%', padding: '18px', borderRadius: '14px', border: 'none', background: '#6366f1', color: 'white', fontWeight: 'bold', fontSize: '18px', cursor: 'pointer', boxShadow: '0 10px 20px -5px rgba(99, 102, 241, 0.5)' },

  fullScreenApp: { display: 'flex', width: '100vw', height: '100vh', background: '#0a0f1e', overflow: 'hidden', position: 'relative' },
  sidebar: { width: '280px', minWidth: '280px', background: 'rgba(15, 23, 42, 0.8)', padding: '40px 24px', display: 'flex', flexDirection: 'column', color: 'white', borderRight: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)', zIndex: 20 },
  brand: { fontSize: '28px', fontWeight: '900', marginBottom: '50px', color: '#818cf8', letterSpacing: '-1.5px' },
  sideNav: { flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' },
  navItem: { padding: '14px 18px', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: '0.2s', color: '#94a3b8' },
  sidebarFooter: { display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)' },
  userTag: { width: '36px', height: '36px', borderRadius: '50%', background: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold' },

  contentArea: { flex: 1, height: '100vh', overflowY: 'auto', padding: '40px 60px', zIndex: 10, position: 'relative' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  refreshBtn: { padding: '10px 20px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', cursor: 'pointer', fontWeight: '600', backdropFilter: 'blur(10px)' },
  
  grid: { display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '24px', maxWidth: '1400px' },
  card: { background: 'rgba(255, 255, 255, 0.03)', borderRadius: '24px', padding: '32px', border: '1px solid rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(30px) saturate(180%)', color: 'white' },
  cardHeader: { fontSize: '18px', fontWeight: '700', marginBottom: '24px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' },

  analysisFlex: { display: 'flex', gap: '40px', alignItems: 'center' },
  scoreCircle: { width: '140px', height: '140px', borderRadius: '50%', border: '10px solid #6366f1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(99, 102, 241, 0.2)' },
  scoreText: { fontSize: '32px', fontWeight: '800', color: 'white' },
  skillWrap: { display: 'flex', flexWrap: 'wrap', gap: '10px' },
  skillBadge: { padding: '8px 16px', background: 'rgba(129, 140, 248, 0.2)', color: '#818cf8', borderRadius: '20px', fontSize: '12px', fontWeight: '700' },

  templateItem: { display: 'flex', alignItems: 'center', gap: '15px', padding: '16px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '12px', background: 'rgba(255,255,255,0.02)' },
  tempIcon: { width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' },
  useBtn: { border: 'none', background: 'none', color: '#818cf8', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer' },

  jobScroll: { display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '15px' },
  jobCard: { minWidth: '300px', padding: '28px', background: 'rgba(15, 23, 42, 0.6)', borderRadius: '24px', textDecoration: 'none', color: 'white', border: '1px solid rgba(255,255,255,0.1)', transition: '0.3s' },
  liveIndicator: { display: 'inline-block', background: '#ef4444', padding: '2px 10px', borderRadius: '6px', fontSize: '10px', fontWeight: 'bold', marginBottom: '18px' },
  jobLink: { marginTop: '20px', color: '#818cf8', fontWeight: '700', fontSize: '14px' }
};