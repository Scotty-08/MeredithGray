import { useState } from 'react'
import { dreams } from '../content.js'

const skyline = [[0, 190, 60], [55, 150, 48], [98, 215, 62], [155, 95, 54], [204, 170, 66], [265, 60, 50], [310, 140, 60], [365, 185, 52], [412, 110, 58], [465, 200, 50], [510, 160, 90]]
const stars = Array.from({ length: 70 }, (_, i) => [(i * 137.5) % 600, (i * 83.3) % 330, 0.7 + ((i * 7) % 5) * 0.35])

function Downtown() {
  return (
    <g>
      <rect width="600" height="420" fill="#a9d3f0" />
      <circle cx="500" cy="70" r="30" fill="#ffd35c" />
      {skyline.map(([x, y, w], i) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={420 - y} fill={['#2f6f8f', '#3f86a3', '#245a78'][i % 3]} />
          {Array.from({ length: 24 }, (_, k) => {
            const cx = x + 9 + (k % 3) * ((w - 18) / 3), cy = y + 14 + Math.floor(k / 3) * 22
            return cy < 300 && <rect key={k} x={cx} y={cy} width="8" height="11" fill="#ffe9a8" opacity={(i + k) % 4 ? 0.85 : 0.25} />
          })}
        </g>
      ))}
      {/* Grandma's cafe */}
      <rect x="170" y="278" width="260" height="142" fill="#fff6e4" />
      <rect x="190" y="334" width="130" height="62" fill="#5f3a2c" />
      <rect x="196" y="340" width="118" height="50" fill="#ffd98a" />
      <path d="M226 368h34v8a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14zM260 370h7a6 6 0 0 1 0 12h-7" fill="#a3312a" />
      <rect x="350" y="330" width="56" height="90" fill="#a3312a" />
      <circle cx="396" cy="378" r="3.5" fill="#ffd35c" />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${160 + i * 28} 300h28v22a14 12 0 0 1-28 0z`} fill={i % 2 ? '#fff' : '#d3246b'} />
      ))}
      <text x="300" y="295" textAnchor="middle" fontFamily="Yeseva One, serif" fontSize="19" fill="#5f3a2c">Cafe</text>
    </g>
  )
}

function Space() {
  return (
    <g>
      <rect width="600" height="420" fill="#101c4a" />
      {stars.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.5 + (i % 3) * 0.25} />)}
      <circle cx="300" cy="860" r="560" fill="#6db8ee" opacity=".35" />
      <circle cx="300" cy="866" r="550" fill="#2d86cf" />
      <path d="M95 385q40-34 92-26t70 34q-20 30-60 40H70q-6-30 25-48zM350 352q60-26 120 6t70 74H400q-10-24-34-34t-16-46z" fill="#4a9a4e" />
      <g className="station">
        <rect x="205" y="146" width="190" height="8" fill="#cfd6e4" />
        {[196, 238, 340, 382].map((x) => (
          <g key={x} fill="#f0a92b">
            <rect x={x - 12} y="86" width="30" height="54" /><rect x={x - 12} y="160" width="30" height="54" />
          </g>
        ))}
        <rect x="268" y="130" width="64" height="40" rx="12" fill="#fff" />
        <circle cx="288" cy="150" r="7" fill="#2d86cf" /><circle cx="312" cy="150" r="7" fill="#2d86cf" />
      </g>
    </g>
  )
}

export default function DreamWindow() {
  const [view, setView] = useState('downtown')
  const open = dreams[view]
  return (
    <section className="dreams">
      <div className="wrap dreams-grid">
        <div className="window">
          <svg viewBox="0 0 600 420" role="img" aria-label={view === 'space' ? 'A classroom window looking out at Earth and a space station' : 'A classroom window looking out at downtown and a small cafe'}>
            <Downtown />
            <g className="space-view" data-on={view === 'space'}><Space /></g>
            <path d="M300 0v420M0 210h600" stroke="#fff" strokeWidth="10" />
          </svg>
          <div className="sill" aria-hidden="true" />
        </div>
        <div>
          <h2>The view I dreamed of</h2>
          <div className="switch">
            {Object.entries(dreams).map(([k, d]) => (
              <button key={k} aria-pressed={view === k} onClick={() => setView(k)}>{d.button}</button>
            ))}
          </div>
          <div aria-live="polite" className="dream-text">
            {open.text.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
      </div>
    </section>
  )
}
