import { useState, useEffect } from 'react'

export default function Sessions({ user }) {
  const [sessions, setSessions] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem('mindbloom_sessions') || '[]'
    setSessions(JSON.parse(saved))
  }, [])

  const join = (id) => {
    const updated = sessions.map(s => 
      s.id === id ? {...s, enrolled: [...(s.enrolled || []), user.id]} : s
    )
    setSessions(updated)
    localStorage.setItem('mindbloom_sessions', JSON.stringify(updated))
    alert('Enrolled successfully!')
  }

  if (sessions.length === 0) {
    return <div style={{background: 'white', padding: '30px', borderRadius: '16px', textAlign: 'center'}}>
      <h2>📅 Live Sessions</h2>
      <p style={{color: '#666', marginTop: '20px'}}>No sessions scheduled yet.</p>
    </div>
  }

  return (
    <div style={{background: 'white', padding: '30px', borderRadius: '16px'}}>
      <h2>📅 Live Sessions</h2>
      <div style={{display: 'grid', gap: '15px', marginTop: '20px'}}>
        {sessions.map(s => (
          <div key={s.id} style={{padding: '20px', background: '#f8f9fa', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div>
              <h3>{s.title}</h3>
              <p style={{color: '#666'}}>📅 {s.date} • ⏰ {s.time}</p>
              <p style={{color: '#666'}}>👨‍🏫 {s.instructor}</p>
            </div>
            <button onClick={() => join(s.id)} style={{padding: '10px 20px', background: '#10B981', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold'}}>
              Join
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}