import { useState } from 'react'
import { downtown } from '../content.js'

const skyline = [[0, 190, 60], [55, 150, 48], [98, 215, 62], [155, 95, 54], [204, 170, 66], [265, 60, 50], [310, 140, 60], [365, 185, 52], [412, 110, 58], [465, 200, 50], [510, 160, 90]]

function Cafe() {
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
      <text x="235" y="295" textAnchor="middle" fontFamily="Yeseva One, serif" fontSize="19" fill="#5f3a2c">Cafe</text>
    </g>
  )
}

export default function DowntownWindow() {
  const [view, setView] = useState('now')
  const { photo, alt } = downtown.now
  const now = view === 'now'
  return (
    <section className="downtown">
      <div className="wrap downtown-grid">
        <div className="window">
          <svg viewBox="0 0 600 420" role="img" aria-label={now ? alt : 'A drawing of downtown with a small cafe'}>
            <Cafe />
            <image className="school-view" data-on={now} href={photo} width="600" height="420" preserveAspectRatio="xMidYMid slice" />
            <path className="panes" data-on={!now} d="M300 0v420M0 210h600" stroke="#fff" strokeWidth="10" />
          </svg>
          <div className="sill" aria-hidden="true" />
        </div>
        <div>
          <h2>My dream was downtown</h2>
          <div className="switch">
            {Object.entries(downtown).map(([k, d]) => (
              <button key={k} aria-pressed={view === k} onClick={() => setView(k)}>{d.button}</button>
            ))}
          </div>
          <p aria-live="polite" className="downtown-text">{downtown[view].text}</p>
        </div>
      </div>
    </section>
  )
}
