import { useState, useEffect } from 'react'

export default function Exercises() {
  const [exercises, setExercises] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem('mindbloom_exercises') || '[]'
    setExercises(JSON.parse(saved))
  }, [])

  if (exercises.length === 0) {
    return <div style={{background: 'white', padding: '30px', borderRadius: '16px', textAlign: 'center'}}>
      <h2>🏋️ Exercises</h2>
      <p style={{color: '#666', marginTop: '20px'}}>No exercises added yet. Admin will add them soon!</p>
    </div>
  }

  return (
    <div style={{background: 'white', padding: '30px', borderRadius: '16px'}}>
      <h2>🏋️ Exercise Routines</h2>
      <div style={{display: 'grid', gap: '15px', marginTop: '20px'}}>
        {exercises.map(ex => (
          <div key={ex.id} style={{padding: '20px', background: '#f8f9fa', borderRadius: '12px'}}>
            <h3>{ex.name}</h3>
            <p style={{color: '#666', margin: '5px 0'}}>⏱️ {ex.duration} mins | 🔥 {ex.difficulty}</p>
            <p>{ex.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}