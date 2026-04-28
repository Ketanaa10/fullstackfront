import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminDashboard({ user, onLogout }) {
  const [tab, setTab] = useState('articles')
  const navigate = useNavigate()
  
  const [article, setArticle] = useState({ title: '', content: '', type: 'mental_health' })
  const [exercise, setExercise] = useState({ name: '', description: '', duration: '', difficulty: 'Beginner' })
  const [session, setSession] = useState({ title: '', date: '', time: '' })
  const [success, setSuccess] = useState('')

  const showSuccess = (msg) => {
    setSuccess(msg)
    setTimeout(() => setSuccess(''), 3000)
  }

  const addArticle = (e) => {
    e.preventDefault()
    const articles = JSON.parse(localStorage.getItem('mindbloom_articles') || '[]')
    articles.push({ ...article, id: Date.now(), author: user.name, date: new Date().toISOString().split('T')[0] })
    localStorage.setItem('mindbloom_articles', JSON.stringify(articles))
    setArticle({ title: '', content: '', type: 'mental_health' })
    showSuccess('Article published successfully!')
  }

  const addExercise = (e) => {
    e.preventDefault()
    const exercises = JSON.parse(localStorage.getItem('mindbloom_exercises') || '[]')
    exercises.push({ ...exercise, id: Date.now() })
    localStorage.setItem('mindbloom_exercises', JSON.stringify(exercises))
    setExercise({ name: '', description: '', duration: '', difficulty: 'Beginner' })
    showSuccess('Exercise added successfully!')
  }

  const addSession = (e) => {
    e.preventDefault()
    const sessions = JSON.parse(localStorage.getItem('mindbloom_sessions') || '[]')
    sessions.push({ ...session, id: Date.now(), instructor: user.name, enrolled: [] })
    localStorage.setItem('mindbloom_sessions', JSON.stringify(sessions))
    setSession({ title: '', date: '', time: '' })
    showSuccess('Session created successfully!')
  }

  const tabs = [
    { id: 'articles', icon: '📝', label: 'Articles' },
    { id: 'exercises', icon: '🏋️', label: 'Exercises' },
    { id: 'sessions', icon: '📅', label: 'Sessions' }
  ]

  return (
    <div className="admin">
      <nav className="admin-nav">
        <div className="admin-brand">
          <span>🧠</span>
          <h2>MindBloom Admin</h2>
        </div>
        <div className="admin-user">
          <span className="admin-badge">👨‍⚕️ Dr. {user?.name}</span>
          <button className="logout-btn" onClick={() => { onLogout(); navigate('/'); }}>
            Logout
          </button>
        </div>
      </nav>

      {success && <div className="success-toast">{success}</div>}

      <div className="admin-container">
        <div className="tab-nav">
          {tabs.map(t => (
            <button key={t.id} className={`tab-btn ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>

        <div className="form-container">
          {tab === 'articles' && (
            <form onSubmit={addArticle} className="content-form">
              <h3>📝 Publish New Article</h3>
              <div className="field">
                <label>Title</label>
                <input placeholder="Article title" value={article.title} onChange={e => setArticle({...article, title: e.target.value})} required />
              </div>
              <div className="field">
                <label>Content</label>
                <textarea rows="6" placeholder="Write your article..." value={article.content} onChange={e => setArticle({...article, content: e.target.value})} required />
              </div>
              <div className="field">
                <label>Category</label>
                <select value={article.type} onChange={e => setArticle({...article, type: e.target.value})}>
                  <option value="mental_health">Mental Health</option>
                  <option value="fitness">Fitness</option>
                  <option value="nutrition">Nutrition</option>
                  <option value="lifestyle">Lifestyle</option>
                </select>
              </div>
              <button type="submit" className="submit-btn">Publish Article</button>
            </form>
          )}

          {tab === 'exercises' && (
            <form onSubmit={addExercise} className="content-form">
              <h3>🏋️ Add Exercise Routine</h3>
              <div className="grid-2">
                <div className="field">
                  <label>Exercise Name</label>
                  <input placeholder="e.g., Push-ups" value={exercise.name} onChange={e => setExercise({...exercise, name: e.target.value})} required />
                </div>
                <div className="field">
                  <label>Duration (mins)</label>
                  <input type="number" placeholder="30" value={exercise.duration} onChange={e => setExercise({...exercise, duration: e.target.value})} required />
                </div>
              </div>
              <div className="field">
                <label>Description</label>
                <textarea rows="3" placeholder="How to perform..." value={exercise.description} onChange={e => setExercise({...exercise, description: e.target.value})} required />
              </div>
              <div className="field">
                <label>Difficulty</label>
                <select value={exercise.difficulty} onChange={e => setExercise({...exercise, difficulty: e.target.value})}>
                  <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                </select>
              </div>
              <button type="submit" className="submit-btn">Add Exercise</button>
            </form>
          )}

          {tab === 'sessions' && (
            <form onSubmit={addSession} className="content-form">
              <h3>📅 Schedule Live Session</h3>
              <div className="field">
                <label>Session Title</label>
                <input placeholder="e.g., Yoga Workshop" value={session.title} onChange={e => setSession({...session, title: e.target.value})} required />
              </div>
              <div className="grid-2">
                <div className="field">
                  <label>Date</label>
                  <input type="date" value={session.date} onChange={e => setSession({...session, date: e.target.value})} required />
                </div>
                <div className="field">
                  <label>Time</label>
                  <input type="time" value={session.time} onChange={e => setSession({...session, time: e.target.value})} required />
                </div>
              </div>
              <button type="submit" className="submit-btn">Create Session</button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .admin {
          min-height: 100vh;
          background: #f1f5f9;
        }
        
        .admin-nav {
          background: #1e293b;
          padding: 15px 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .admin-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          color: white;
        }
        
        .admin-brand span { font-size: 1.8rem; }
        
        .admin-brand h2 {
          font-size: 1.4rem;
          font-weight: 800;
          color: #a5b4fc;
        }
        
        .admin-user {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .admin-badge {
          background: rgba(255,255,255,0.1);
          padding: 8px 16px;
          border-radius: 25px;
          font-weight: 600;
          font-size: 0.9rem;
          color: #e2e8f0;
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
        
        .success-toast {
          background: #10b981;
          color: white;
          padding: 15px 25px;
          text-align: center;
          font-weight: 600;
          animation: slideDown 0.4s ease;
          position: sticky;
          top: 0;
          z-index: 50;
        }
        
        .admin-container {
          max-width: 750px;
          margin: 0 auto;
          padding: 20px;
        }
        
        .tab-nav {
          display: flex;
          gap: 10px;
          margin-bottom: 25px;
        }
        
        .tab-btn {
          flex: 1;
          padding: 14px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-weight: 600;
          color: #64748b;
          font-size: 1rem;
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
        
        .form-container {
          animation: fadeIn 0.4s ease;
        }
        
        .content-form {
          background: white;
          padding: 35px;
          border-radius: 20px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
        }
        
        .content-form h3 {
          font-size: 1.4rem;
          margin-bottom: 25px;
          color: #1a1a1a;
        }
        
        .field {
          margin-bottom: 18px;
        }
        
        .field label {
          display: block;
          font-weight: 600;
          color: #374151;
          margin-bottom: 6px;
          font-size: 0.9rem;
        }
        
        .field input,
        .field textarea,
        .field select {
          width: 100%;
          padding: 13px;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          font-size: 1rem;
          background: #f8fafc;
          box-sizing: border-box;
        }
        
        .field textarea {
          resize: vertical;
          font-family: inherit;
        }
        
        .grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }
        
        .submit-btn {
          width: 100%;
          padding: 16px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 1.05rem;
          font-weight: 700;
          margin-top: 10px;
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.35);
        }
        
        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(102, 126, 234, 0.45);
        }
        
        @media (max-width: 600px) {
          .admin-nav { padding: 12px 15px; }
          .admin-brand h2 { font-size: 1.2rem; }
          .admin-badge { display: none; }
          .content-form { padding: 25px 20px; }
          .grid-2 { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}