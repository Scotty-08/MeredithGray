import { useState } from 'react'

const TONES = ['#c9184a', '#e0476f', '#f28aa5', '#a30f36', '#ffd0db']

function handful(n, start) {
  return Array.from({ length: n }, (_, i) => {
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random())
    return {
      id: start + i, x: 50 + Math.cos(a) * r * 42, y: 50 + Math.sin(a) * r * 38,
      turn: Math.random() * 360, size: 16 + Math.random() * 14, delay: Math.random() * 700,
      tone: TONES[Math.floor(Math.random() * TONES.length)],
    }
  })
}

export default function PetalTable() {
  const [petals, setPetals] = useState([])
  const full = petals.length >= 150
  return (
    <div className="petal-table">
      <div className="cloth" aria-hidden="true">
        {petals.map((p) => (
          <i key={p.id} style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size * 1.15, background: p.tone, '--turn': `${p.turn}deg`, animationDelay: `${p.delay}ms` }} />
        ))}
      </div>
      {full
        ? <button onClick={() => setPetals([])}>Clear the table</button>
        : <button onClick={() => setPetals((p) => [...p, ...handful(30, p.length)])}>Scatter rose petals</button>}
    </div>
  )
}
