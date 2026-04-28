import { useState } from 'react'

const RESPONSES = {
  sad: "I'm sorry you're feeling this way. Try deep breathing: inhale 4s, hold 4s, exhale 4s. Want to talk about it?",
  anxious: "Anxiety is tough. Try the 5-4-3-2-1 technique: name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.",
  stress: "Take a break! Step away for 5 minutes. Stretch, drink water, or listen to calming music.",
  depressed: "You're not alone. Please reach out to a counselor or call a helpline. Self-care is important.",
  happy: "That's wonderful! Keep doing what makes you happy. Share your positivity with others!",
  default: "I'm here to listen. Tell me more about how you're feeling. You can say words like: sad, anxious, stressed, happy..."
}

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your mental wellness assistant. How are you feeling today?", sender: 'bot' }
  ])
  const [input, setInput] = useState('')

  const send = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    setMessages([...messages, { text: input, sender: 'user' }])
    
    const lower = input.toLowerCase()
    let reply = RESPONSES.default
    Object.keys(RESPONSES).forEach(key => {
      if (lower.includes(key)) reply = RESPONSES[key]
    })
    
    setTimeout(() => {
      setMessages(prev => [...prev, { text: reply, sender: 'bot' }])
    }, 500)
    
    setInput('')
  }

  return (
    <div style={{background: 'white', padding: '30px', borderRadius: '16px'}}>
      <h2>🤖 Mental Health Assistant</h2>
      
      <div style={{height: '300px', overflowY: 'auto', margin: '20px 0', padding: '10px', background: '#f8f9fa', borderRadius: '12px'}}>
        {messages.map((m, i) => (
          <div key={i} style={{
            textAlign: m.sender === 'user' ? 'right' : 'left',
            marginBottom: '10px'
          }}>
            <span style={{
              display: 'inline-block',
              padding: '10px 15px',
              background: m.sender === 'user' ? '#7C3AED' : '#e0e0e0',
              color: m.sender === 'user' ? 'white' : '#333',
              borderRadius: '12px',
              maxWidth: '80%'
            }}>
              {m.text}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={send} style={{display: 'flex', gap: '10px'}}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type how you feel..." style={{flex: 1, padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
        <button type="submit" style={{padding: '12px 24px', background: '#7C3AED', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold'}}>Send</button>
      </form>
    </div>
  )
}