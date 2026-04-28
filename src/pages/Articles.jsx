import { useState, useEffect } from 'react'

export default function Articles() {
  const [articles, setArticles] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem('mindbloom_articles') || '[]'
    setArticles(JSON.parse(saved))
  }, [])

  if (articles.length === 0) {
    return <div style={{background: 'white', padding: '30px', borderRadius: '16px', textAlign: 'center'}}>
      <h2>📚 Articles</h2>
      <p style={{color: '#666', marginTop: '20px'}}>No articles yet. Check back later!</p>
    </div>
  }

  return (
    <div style={{background: 'white', padding: '30px', borderRadius: '16px'}}>
      <h2>📚 Mental Health Articles</h2>
      <div style={{display: 'grid', gap: '15px', marginTop: '20px'}}>
        {articles.map(a => (
          <div key={a.id} style={{padding: '20px', background: '#f8f9fa', borderRadius: '12px'}}>
            <span style={{background: '#7C3AED', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '12px'}}>{a.type}</span>
            <h3 style={{marginTop: '10px'}}>{a.title}</h3>
            <p style={{color: '#666'}}>{a.content?.substring(0, 150)}...</p>
            <p style={{fontSize: '13px', color: '#999', marginTop: '10px'}}>By {a.author} • {a.date}</p>
          </div>
        ))}
      </div>
    </div>
  )
}