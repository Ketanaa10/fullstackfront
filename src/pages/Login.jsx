import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    setTimeout(() => {
      const result = onLogin(email, password)
      if (result.success) {
        navigate(result.role === 'admin' ? '/admin' : '/dashboard')
      } else {
        setError(result.message)
      }
      setLoading(false)
    }, 600)
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-icon">🧠</span>
          <h1>Welcome Back</h1>
          <p>Sign in to continue your wellness journey</p>
        </div>
        
        {error && <div className="alert-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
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
              <input type={showPass ? 'text' : 'password'} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
              <button type="button" className="toggle-pass" onClick={() => setShowPass(!showPass)}>
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>
          
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>
        </form>
        
        <p className="auth-link">Don't have an account? <Link to="/signup">Create one</Link></p>
        
        <div className="demo-box">
          <h4>📋 Demo Credentials</h4>
          <div className="demo-item">👨‍⚕️ Admin: admin@mindbloom.com / admin123</div>
          <div className="demo-item">👤 User: user@mindbloom.com / user123</div>
        </div>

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
        
        .toggle-pass {
          position: absolute;
          right: 14px;
          background: none;
          border: none;
          font-size: 1.2rem;
          cursor: pointer;
          padding: 5px;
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
        
        .auth-link a:hover {
          text-decoration: underline;
        }
        
        .demo-box {
          margin-top: 25px;
          padding: 18px;
          background: #f8fafc;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
        }
        
        .demo-box h4 {
          font-size: 0.85rem;
          color: #64748b;
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .demo-item {
          font-size: 0.85rem;
          color: #475569;
          padding: 5px 0;
          font-family: 'Courier New', monospace;
        }
        
        .back-link {
          display: block;
          text-align: center;
          margin-top: 18px;
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.9rem;
        }
        
        .back-link:hover {
          color: #667eea;
        }
        
        @media (max-width: 500px) {
          .auth-card {
            padding: 35px 25px;
          }
        }
      `}</style>
    </div>
  )
}