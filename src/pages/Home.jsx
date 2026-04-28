import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="home-page">
      <div className="home-container">
        <div className="home-content">
          <div className="home-icon">🧠</div>
          <h1 className="home-title">MindBloom</h1>
          <p className="home-subtitle">Nurture Your Mental Wellness</p>
          <p className="home-description">Your all-in-one platform for mental health support, fitness tracking, and wellness resources designed for students.</p>
          
          <div className="home-buttons">
            <Link to="/signup" className="btn-primary">
              Get Started Free ✨
            </Link>
            <Link to="/login" className="btn-secondary">
              I Have an Account
            </Link>
          </div>

          <div className="home-features">
            {[
              { icon: '💪', title: 'BMI Calculator', desc: 'Track your fitness' },
              { icon: '🏋️', title: 'Exercises', desc: 'Guided workouts' },
              { icon: '📚', title: 'Articles', desc: 'Mental health tips' },
              { icon: '📅', title: 'Live Sessions', desc: 'Join workshops' },
              { icon: '🤖', title: 'AI Support', desc: '24/7 chatbot' }
            ].map(f => (
              <div key={f.title} className="feature-card">
                <span className="feature-icon">{f.icon}</span>
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .home-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
          padding: 20px;
          position: relative;
          overflow: hidden;
        }
        
        .home-page::before {
          content: '';
          position: absolute;
          width: 500px;
          height: 500px;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
          top: -100px;
          right: -100px;
        }
        
        .home-page::after {
          content: '';
          position: absolute;
          width: 300px;
          height: 300px;
          background: rgba(255,255,255,0.05);
          border-radius: 50%;
          bottom: -50px;
          left: -50px;
        }
        
        .home-container {
          max-width: 550px;
          width: 100%;
          position: relative;
          z-index: 1;
          animation: fadeInUp 0.8s ease;
        }
        
        .home-content {
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(20px);
          border-radius: 30px;
          padding: 50px 40px;
          text-align: center;
          box-shadow: 0 25px 60px rgba(0,0,0,0.2);
        }
        
        .home-icon {
          font-size: 4rem;
          animation: float 3s ease-in-out infinite;
          margin-bottom: 10px;
        }
        
        .home-title {
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 5px;
        }
        
        .home-subtitle {
          font-size: 1.2rem;
          color: #666;
          margin-bottom: 15px;
          font-weight: 500;
        }
        
        .home-description {
          color: #888;
          margin-bottom: 30px;
          line-height: 1.6;
        }
        
        .home-buttons {
          display: flex;
          gap: 12px;
          margin-bottom: 40px;
        }
        
        .btn-primary, .btn-secondary {
          flex: 1;
          padding: 16px;
          border-radius: 15px;
          font-weight: 700;
          font-size: 16px;
          text-decoration: none;
          transition: all 0.3s;
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }
        
        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(102, 126, 234, 0.5);
        }
        
        .btn-secondary {
          background: white;
          color: #667eea;
          border: 2px solid #e0e0e0;
        }
        
        .btn-secondary:hover {
          border-color: #667eea;
          transform: translateY(-3px);
        }
        
        .home-features {
          display: grid;
          gap: 10px;
        }
        
        .feature-card {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px;
          background: #f8f7ff;
          border-radius: 15px;
          text-align: left;
          transition: all 0.3s;
        }
        
        .feature-card:hover {
          background: #ede9fe;
          transform: translateX(5px);
        }
        
        .feature-icon {
          font-size: 1.8rem;
        }
        
        .feature-card strong {
          display: block;
          color: #333;
          font-size: 0.95rem;
        }
        
        .feature-card p {
          color: #888;
          font-size: 0.85rem;
          margin: 0;
        }
        
        @media (max-width: 600px) {
          .home-content {
            padding: 35px 25px;
          }
          .home-title {
            font-size: 2.5rem;
          }
          .home-buttons {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  )
}