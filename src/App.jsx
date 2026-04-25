import { useState, useEffect } from 'react';
import './App.css';

const API_URL = '/api/featured-alumni?limit=50';

const statusColor = s => {
  if (!s) return { bg: '#f3f4f6', text: '#6b7280' };
  const v = s.toLowerCase();
  if (v.includes('employ') || v.includes('work')) return { bg: '#dcfce7', text: '#16a34a' };
  if (v.includes('self'))  return { bg: '#ede9fe', text: '#7c3aed' };
  if (v.includes('stud'))  return { bg: '#e0f2fe', text: '#0891b2' };
  return { bg: '#f3f4f6', text: '#6b7280' };
};

function AlumniCard({ alumni, delay }) {
  const sc       = statusColor(alumni.current_status);
  const initials = alumni.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || '?';

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      {alumni.current_status && (
        <span className="badge" style={{ background: sc.bg, color: sc.text }}>
          {alumni.current_status}
        </span>
      )}

      <div className="avatar-wrap">
        {alumni.photo
          ? <img src={alumni.photo} alt={alumni.name} className="avatar-img" />
          : <div className="avatar-initials">{initials}</div>
        }
      </div>

      <div className="name">{alumni.name}</div>

      <div className="role">
        {alumni.designation || ''}{alumni.designation && alumni.organization_name ? ' · ' : ''}{alumni.organization_name || ''}
      </div>

      <div className="divider" />

      <div className="meta">
        {alumni.institution && (
          <div className="meta-row">
            <svg width="11" height="11" fill="#6b7280" viewBox="0 0 16 16">
              <path d="M8.211 2.047a.5.5 0 0 0-.422 0l-7.5 3.5a.5.5 0 0 0 .025.917l7.5 3a.5.5 0 0 0 .372 0L14 7.14V13a1 1 0 0 0-1 1v2h3v-2a1 1 0 0 0-1-1V6.739l.686-.275a.5.5 0 0 0 .025-.917l-7.5-3.5Z"/>
              <path d="M4.176 9.032a.5.5 0 0 0-.656.327l-.5 1.7a.5.5 0 0 0 .294.605l4.5 1.8a.5.5 0 0 0 .372 0l4.5-1.8a.5.5 0 0 0 .294-.605l-.5-1.7a.5.5 0 0 0-.656-.327L8 10.466 4.176 9.032Z"/>
            </svg>
            {alumni.institution}{alumni.batch ? `, ${alumni.batch}` : ''}
          </div>
        )}
        {alumni.work_location && (
          <div className="meta-row">
            <svg width="11" height="11" fill="#6b7280" viewBox="0 0 16 16">
              <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
            </svg>
            {alumni.work_location}
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [alumni,  setAlumni]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(d => setAlumni(Array.isArray(d) ? d : []))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <div className="header">
        <h1>Featured Alumni</h1>
        <p>Our distinguished graduates making an impact worldwide</p>
      </div>

      {loading ? (
        <div className="spinner-wrap">
          <div className="spinner" />
          Loading alumni...
        </div>
      ) : error ? (
        <div className="empty">
          <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
          Could not load alumni. Make sure the backend is running.<br />
          <small style={{ color: '#cbd5e1' }}>{error}</small>
        </div>
      ) : alumni.length === 0 ? (
        <div className="empty">No featured alumni found.</div>
      ) : (
        <div className="grid">
          {alumni.map((a, i) => (
            <AlumniCard key={a.id} alumni={a} delay={i * 60} />
          ))}
        </div>
      )}
    </div>
  );
}
