import { useState } from 'react'

export default function BMICalculator() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [bmi, setBmi] = useState(null)

  const calculate = (e) => {
    e.preventDefault()
    const h = height / 100
    setBmi((weight / (h * h)).toFixed(1))
  }

  const getCategory = (b) => {
    if (b < 18.5) return { text: 'Underweight', color: '#F59E0B' }
    if (b < 25) return { text: 'Normal', color: '#10B981' }
    if (b < 30) return { text: 'Overweight', color: '#F59E0B' }
    return { text: 'Obese', color: '#EF4444' }
  }

  return (
    <div style={{background: 'white', padding: '30px', borderRadius: '16px'}}>
      <h2>💪 BMI Calculator</h2>
      <form onSubmit={calculate} style={{marginTop: '20px'}}>
        <input type="number" placeholder="Height (cm)" value={height} onChange={e => setHeight(e.target.value)} required style={{width: '100%', padding: '12px', marginBottom: '10px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
        <input type="number" placeholder="Weight (kg)" value={weight} onChange={e => setWeight(e.target.value)} required style={{width: '100%', padding: '12px', marginBottom: '15px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} />
        <button type="submit" style={{width: '100%', padding: '14px', background: '#7C3AED', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold'}}>Calculate</button>
      </form>
      {bmi && (
        <div style={{marginTop: '20px', padding: '20px', background: '#f8f9fa', borderRadius: '12px', textAlign: 'center'}}>
          <h3>Your BMI: {bmi}</h3>
          <p style={{color: getCategory(parseFloat(bmi)).color, fontWeight: 'bold', fontSize: '18px'}}>{getCategory(parseFloat(bmi)).text}</p>
        </div>
      )}
    </div>
  )
}