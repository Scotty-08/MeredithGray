import { useState } from 'react'

// Five eggs hidden in the grass. One of them holds the ring.
const EGGS = [
  { x: 82, y: 262, color: '#f7b52c', band: '#fff' },
  { x: 205, y: 318, color: '#7fc4e8', band: '#f7b52c' },
  { x: 318, y: 250, color: '#f28aa5', band: '#fff' },
  { x: 430, y: 322, color: '#e0476f', band: '#ffd0db', ring: true },
  { x: 530, y: 268, color: '#a98ad6', band: '#fff' },
]
const TUFTS = Array.from({ length: 46 }, (_, i) => [(i * 137.5) % 600, 225 + ((i * 61) % 185)])

function Grass({ x, y, s = 1 }) {
  return <path d={`M${x - 26 * s} ${y}q2-${20 * s} -5-${30 * s}q14 ${8 * s} 15 ${22 * s}q0-${24 * s} 6-${36 * s}q9 ${16 * s} 7 ${35 * s}q5-${18 * s} 17-${27 * s}q-4 ${18 * s} 1 ${36 * s}z`} fill="#2f7a37" />
}

export default function EggHunt() {
  const [open, setOpen] = useState([])
  const found = open.includes(3)
  const crack = (i) => setOpen((o) => (o.includes(i) ? o : [...o, i]))
  return (
    <div className="scene">
      <svg viewBox="0 0 600 420" role="group" aria-label="Easter eggs hidden in the grass at the park">
        <rect width="600" height="420" fill="#bfe3f7" />
        <circle cx="505" cy="66" r="30" fill="#ffd35c" />
        <path d="M0 190q150-70 300-20t300-14v264H0z" fill="#8cc98a" />
        <path d="M330 196q110-22 270 2v22q-160-16-270 0z" fill="#5fa9d8" />
        <path d="M0 222q160-26 330-6t270-4v208H0z" fill="#5daa55" />
        {TUFTS.map(([x, y], i) => <path key={i} d={`M${x} ${y}l-4-10M${x} ${y}l0-13M${x} ${y}l5-10`} stroke="#3d8a40" strokeWidth="2" />)}
        {EGGS.map((e, i) => {
          const on = open.includes(i)
          return (
            <g
              key={i} className="egg" data-open={on} role="button" tabIndex={on ? -1 : 0}
              aria-label={on ? (e.ring ? 'The ring' : 'Candy') : `Open egg ${i + 1}`}
              onClick={() => crack(i)}
              onKeyDown={(k) => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); crack(i) } }}
            >
              <circle cx={e.x} cy={e.y - 8} r="44" fill="transparent" />
              {on && (e.ring ? (
                <g className="prize">
                  <circle cx={e.x} cy={e.y - 40} r="17" fill="none" stroke="#f7b52c" strokeWidth="6" />
                  <path d={`M${e.x - 13} ${e.y - 72}h26l8 9-21 20-21-20z`} fill="#fff" stroke="#7fc4e8" strokeWidth="2.5" />
                </g>
              ) : (
                <g className="prize">
                  <circle cx={e.x} cy={e.y - 34} r="9" fill="#c81f63" />
                  <path d={`M${e.x - 9} ${e.y - 34}l-12-8v16zM${e.x + 9} ${e.y - 34}l12-8v16z`} fill="#f28aa5" />
                </g>
              ))}
              <path className="egg-top" d={`M${e.x - 25} ${e.y}c0-26 12-44 25-44s25 18 25 44z`} fill={e.color} style={{ transformOrigin: `${e.x + 25}px ${e.y}px` }} />
              <path d={`M${e.x - 25} ${e.y}c0 16 11 25 25 25s25-9 25-25z`} fill={e.color} />
              <path d={`M${e.x - 25} ${e.y}h50`} stroke={e.band} strokeWidth="5" />
              <Grass x={e.x} y={e.y + 34} s={0.95} />
            </g>
          )
        })}
      </svg>
      <div className="scene-bar">
        <p aria-live="polite">
          {found ? 'She said yes!' : open.length ? 'Just candy. Try another egg.' : 'Ted hid a surprise. Open the eggs to find it.'}
        </p>
        {found && <button onClick={() => setOpen([])}>Hide them again</button>}
      </div>
    </div>
  )
}
