import { useState } from 'react'
import './App.css'

function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#3b82f6' }
  if (bmi < 25)   return { label: 'Normal weight', color: '#22c55e' }
  if (bmi < 30)   return { label: 'Overweight', color: '#f97316' }
  return           { label: 'Obese', color: '#ef4444' }
}

function App() {
  const [unit, setUnit] = useState('metric')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [bmi, setBmi] = useState(null)

  const calculate = () => {
    const w = parseFloat(weight)
    const h = parseFloat(height)
    if (!w || !h || w <= 0 || h <= 0) return

    let result
    if (unit === 'metric') {
      const hm = h / 100
      result = w / (hm * hm)
    } else {
      result = (703 * w) / (h * h)
    }
    setBmi(result.toFixed(1))
  }

  const reset = () => {
    setWeight('')
    setHeight('')
    setBmi(null)
  }

  const category = bmi ? getBMICategory(parseFloat(bmi)) : null

  return (
    <div className="app">
      <div className="card">
        <h1>BMI Calculator</h1>

        <div className="unit-toggle">
          <button
            className={unit === 'metric' ? 'active' : ''}
            onClick={() => { setUnit('metric'); reset() }}
          >
            Metric
          </button>
          <button
            className={unit === 'imperial' ? 'active' : ''}
            onClick={() => { setUnit('imperial'); reset() }}
          >
            Imperial
          </button>
        </div>

        <div className="inputs">
          <div className="input-group">
            <label>Weight ({unit === 'metric' ? 'kg' : 'lbs'})</label>
            <input
              type="number"
              placeholder={unit === 'metric' ? 'e.g. 70' : 'e.g. 154'}
              value={weight}
              onChange={e => setWeight(e.target.value)}
              min="1"
            />
          </div>
          <div className="input-group">
            <label>Height ({unit === 'metric' ? 'cm' : 'inches'})</label>
            <input
              type="number"
              placeholder={unit === 'metric' ? 'e.g. 175' : 'e.g. 69'}
              value={height}
              onChange={e => setHeight(e.target.value)}
              min="1"
            />
          </div>
        </div>

        <button className="calc-btn" onClick={calculate}>Calculate BMI</button>

        {bmi && (
          <div className="result" style={{ borderColor: category.color }}>
            <p className="bmi-value" style={{ color: category.color }}>{bmi}</p>
            <p className="bmi-label" style={{ color: category.color }}>{category.label}</p>
            <div className="bmi-scale">
              <span style={{ color: '#3b82f6' }}>Underweight &lt;18.5</span>
              <span style={{ color: '#22c55e' }}>Normal 18.5–24.9</span>
              <span style={{ color: '#f97316' }}>Overweight 25–29.9</span>
              <span style={{ color: '#ef4444' }}>Obese 30+</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
