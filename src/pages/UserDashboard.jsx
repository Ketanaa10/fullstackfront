import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BMICalculator from './BMICalculator'
import Exercises from './Exercises'
import Articles from './Articles'
import Sessions from './Sessions'
import Chatbot from './Chatbot'

export default function UserDashboard({ user, onLogout }) {
  const [tab, setTab] = useState('bmi')
  const navigate = useNavigate()

  const tabs = [
    { id: 'bmi', label: 'BMI', icon: '💪' },
    { id: 'exercises', label: 'Exercises', icon: '🏋️' },
    { id: 'articles', label: 'Articles', icon: '📚' },
    { id: 'sessions', label: 'Sessions', icon: '📅' },
    { id: 'chat', label: 'AI Support', icon: '🤖' }
  ]

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="nav-brand">
          <span>🧠</span>
          <h2>MindBloom</h2>
        </div>
        <div className="nav-user">
          <span className="user-badge">👤 {user?.name}</span>
          <button className="logout-btn" onClick={() => { onLogout(); navigate('/'); }}>
            Logout
          </button>
        </div>
      </nav>

      <div className="tab-nav">
        {tabs.map(t => (
          <button key={t.id} className={`tab-btn ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
            <span className="tab-icon">{t.icon}</span>
            <span className="tab-label">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="tab-content">
        {tab === 'bmi' && <BMICalculator />}
        {tab === 'exercises' && <Exercises />}
        {tab === 'articles' && <Articles />}
        {tab === 'sessions' && <Sessions user={user} />}
        {tab === 'chat' && <Chatbot />}
      </div>

      <style>{`
        .dashboard {
          min-height: 100vh;
          background: #f1f5f9;
        }
        
        .navbar {
          background: white;
          padding: 15px 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 15px rgba(0,0,0,0.08);
          position: sticky;
          top: 0;
          z-index: 100;
        }
        
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .nav-brand span { font-size: 1.8rem; }
        
        .nav-brand h2 {
          font-size: 1.4rem;
          font-weight: 800;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .nav-user {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .user-badge {
          background: #f1f5f9;
          padding: 8px 16px;
          border-radius: 25px;
          font-weight: 600;
          font-size: 0.9rem;
        }
        
        .logout-btn {
          padding: 8px 18px;
          background: #ef4444;
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          font-size: 0.9rem;
        }
        
        .logout-btn:hover {
          background: #dc2626;
          transform: translateY(-1px);
        }
        
        .tab-nav {
          display: flex;
          gap: 8px;
          padding: 20px;
          justify-content: center;
          flex-wrap: wrap;
          max-width: 900px;
          margin: 0 auto;
        }
        
        .tab-btn {
          padding: 12px 20px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-weight: 600;
          color: #64748b;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.95rem;
        }
        
        .tab-btn:hover {
          border-color: #667eea;
          color: #667eea;
        }
        
        .tab-btn.active {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border-color: transparent;
          box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
        }
        
        .tab-icon { font-size: 1.2rem; }
        
        .tab-content {
          max-width: 900px;
          margin: 0 auto;
          padding: 0 20px 40px;
          animation: fadeIn 0.4s ease;
        }
        
        @media (max-width: 600px) {
          .navbar { padding: 12px 15px; }
          .nav-brand h2 { font-size: 1.2rem; }
          .user-badge { display: none; }
          .tab-btn { padding: 10px 15px; font-size: 0.85rem; }
          .tab-label { display: none; }
          .tab-icon { font-size: 1.4rem; }
        }
      `}</style>
    </div>
  )
}