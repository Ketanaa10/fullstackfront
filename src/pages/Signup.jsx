import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Signup({ onSignup }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (password.length < 6) { setError('Password must be at least 6 characters'); return }
    setLoading(true)
    
    setTimeout(() => {
      const result = onSignup(name, email, password)
      if (result.success) navigate('/dashboard')
      else setError(result.message)
      setLoading(false)
    }, 600)
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-icon">🌟</span>
          <h1>Join MindBloom</h1>
          <p>Start your wellness journey today</p>
        </div>
        
        {error && <div className="alert-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Full Name</label>
            <div className="input-wrapper">
              <span>👤</span>
              <input type="text" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} required />
            </div>
          </div>
          
          <div className="input-group">
            <label>Email</label>
            <div className="input-wrapper">
              <span>📧</span>
              <input type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
          </div>
          
          <div className="input-group">
            <label>Password</label>
            <div className="input-wrapper">
              <span>🔒</span>
              <input type="password" placeholder="Min 6 characters" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            {password && (
              <div className="strength-bar">
                <div className={`strength-fill ${password.length >= 6 ? 'medium' : 'weak'} ${password.length >= 8 ? 'strong' : ''}`} style={{width: `${Math.min(password.length * 15, 100)}%`}}></div>
              </div>
            )}
          </div>
          
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account →'}
          </button>
        </form>
        
        <p className="auth-link">Already have an account? <Link to="/login">Sign in</Link></p>
        <Link to="/" className="back-link">← Back to Home</Link>
      </div>

      <style>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 20px;
        }
        
        .auth-card {
          background: white;
          border-radius: 25px;
          padding: 45px 40px;
          max-width: 430px;
          width: 100%;
          box-shadow: 0 25px 60px rgba(0,0,0,0.25);
          animation: fadeInUp 0.6s ease;
        }
        
        .auth-header {
          text-align: center;
          margin-bottom: 30px;
        }
        
        .auth-icon {
          font-size: 3.5rem;
          display: block;
          margin-bottom: 10px;
          animation: float 3s ease-in-out infinite;
        }
        
        .auth-header h1 {
          font-size: 2rem;
          font-weight: 800;
          color: #1a1a1a;
          margin-bottom: 5px;
        }
        
        .auth-header p {
          color: #888;
          font-size: 0.95rem;
        }
        
        .alert-error {
          background: #fef2f2;
          color: #dc2626;
          padding: 14px;
          border-radius: 12px;
          margin-bottom: 20px;
          font-size: 0.9rem;
          text-align: center;
          border: 1px solid #fecaca;
          animation: slideDown 0.3s ease;
        }
        
        .input-group {
          margin-bottom: 18px;
        }
        
        .input-group label {
          display: block;
          font-weight: 600;
          color: #374151;
          margin-bottom: 6px;
          font-size: 0.9rem;
        }
        
        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }
        
        .input-wrapper span {
          position: absolute;
          left: 14px;
          font-size: 1.2rem;
        }
        
        .input-wrapper input {
          width: 100%;
          padding: 14px 14px 14px 45px;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          font-size: 1rem;
          background: #f9fafb;
          box-sizing: border-box;
        }
        
        .strength-bar {
          height: 4px;
          background: #e5e7eb;
          border-radius: 2px;
          margin-top: 8px;
          overflow: hidden;
        }
        
        .strength-fill {
          height: 100%;
          border-radius: 2px;
          transition: all 0.4s;
        }
        
        .weak { background: #ef4444; }
        .medium { background: #f59e0b; }
        .strong { background: #10b981; }
        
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
        
        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(102, 126, 234, 0.45);
        }
        
        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        
        .auth-link {
          text-align: center;
          margin-top: 22px;
          color: #888;
          font-size: 0.95rem;
        }
        
        .auth-link a {
          color: #667eea;
          font-weight: 700;
          text-decoration: none;
        }
        
        .back-link {
          display: block;
          text-align: center;
          margin-top: 18px;
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.9rem;
        }
        
        .back-link:hover { color: #667eea; }
        
        @media (max-width: 500px) {
          .auth-card { padding: 35px 25px; }
        }
      `}</style>
    </div>
  )
}