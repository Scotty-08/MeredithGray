import { useState } from 'react'

const DROPS = Array.from({ length: 80 }, (_, i) => ({ x: (i * 97.3) % 640, d: -((i * 0.37) % 1), l: 12 + (i % 4) * 4 }))

const Wheel = ({ x, y, r }) => (
  <g className="wheel" style={{ transformOrigin: `${x}px ${y}px` }}>
    <circle cx={x} cy={y} r={r} fill="none" stroke="#5f3a2c" strokeWidth="4" />
    <path d={`M${x - r} ${y}h${r * 2}M${x} ${y - r}v${r * 2}M${x - r * 0.7} ${y - r * 0.7}l${r * 1.4} ${r * 1.4}M${x + r * 0.7} ${y - r * 0.7}l${-r * 1.4} ${r * 1.4}`} stroke="#5f3a2c" strokeWidth="2" />
  </g>
)

// The rain stops for the ride from the church to the reception, then starts again.
export default function CarriageRide() {
  const [ride, setRide] = useState('waiting')
  const start = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setRide('done')
    else setRide('riding')
  }
  return (
    <div className="scene">
      <svg viewBox="0 0 600 420" className="wedding" data-ride={ride} role="img" aria-label="A horse and carriage going from a church to a reception hall">
        <rect width="600" height="420" fill="#8fa5b8" />
        <rect className="clear-sky" width="600" height="420" fill="#a9d8f5" />
        <g className="sun"><circle cx="300" cy="82" r="34" fill="#ffd35c" /></g>
        <g className="clouds" fill="#dfe6ec">
          <path d="M60 92a30 30 0 0 1 52-18 36 36 0 0 1 66 6 24 24 0 0 1 4 46H66a22 22 0 0 1-6-34z" />
          <path d="M270 74a30 30 0 0 1 52-18 36 36 0 0 1 66 6 24 24 0 0 1 4 46H276a22 22 0 0 1-6-34z" />
          <path d="M430 104a30 30 0 0 1 52-18 36 36 0 0 1 66 6 24 24 0 0 1 4 46H436a22 22 0 0 1-6-34z" />
        </g>
        <path d="M0 296q300-26 600 0v124H0z" fill="#5daa55" />
        <path d="M0 338h600v46H0z" fill="#b9a68f" />
        <g>
          <path d="M20 318V220l52-38 52 38v98z" fill="#fff" />
          <path d="M50 206V134l22-42 22 42v72z" fill="#fff" />
          <path d="M44 138l28-54 28 54zM12 226l60-46 60 46-6 8-54-41-54 41z" fill="#9c2f27" />
          <path d="M72 84V58M63 67h18" stroke="#f7b52c" strokeWidth="5" />
          <path d="M57 318v-40a15 15 0 0 1 30 0v40z" fill="#5f3a2c" />
          <circle cx="72" cy="164" r="10" fill="#7fc4e8" />
        </g>
        <g>
          <rect x="462" y="222" width="122" height="96" fill="#fff6e4" />
          <path d="M452 224l71-42 71 42z" fill="#0b6266" />
          <rect x="508" y="268" width="30" height="50" fill="#5f3a2c" />
          <rect x="474" y="244" width="22" height="28" fill="#ffd98a" /><rect x="550" y="244" width="22" height="28" fill="#ffd98a" />
          <path d="M462 234q31 20 61 0q30 20 61 0" fill="none" stroke="#c81f63" strokeWidth="5" />
        </g>
        <g className="carriage" onAnimationEnd={(e) => e.animationName === 'carriage-ride' && setRide('done')}>
          <path d="M20 300h70q4 34-20 40H36q-20-8-16-40z" fill="#fff" stroke="#0b6266" strokeWidth="3" />
          <path d="M18 302q-6-46 34-48l6 48z" fill="#0b6266" />
          <circle cx="64" cy="278" r="9" fill="#f3cdb0" /><path d="M54 300q0-13 10-13t10 13z" fill="#fff" />
          <circle cx="82" cy="276" r="9" fill="#f3cdb0" /><path d="M72 300q0-15 10-15t10 15z" fill="#12324a" />
          <path d="M55 278q2-14 14-10q-8 4-6 16z" fill="#7a3b22" />
          <path d="M73 274a9.5 9.5 0 0 1 17-4q-6 3-12 1-2 0-2 5z" fill="#4a3226" />
          <Wheel x={32} y={350} r={17} /><Wheel x={80} y={352} r={14} />
          <path d="M88 334h34" stroke="#5f3a2c" strokeWidth="4" />
          <g className="horse">
            <path d="M118 312q22-8 40 0l14-28q8-8 16 0l12 13-6 7-14-3-10 24q-4 12-14 12h-34q-10-6-4-25z" fill="#7a4a30" />
            <path d="M172 284l-16 28 6 3 18-27zM118 314q-12 6-10 26 8-6 14-18z" fill="#3a2118" />
            <path d="M124 334v32M136 336v30M156 336v30M166 332v34" stroke="#7a4a30" strokeWidth="7" />
          </g>
        </g>
        <g className="rain" stroke="#e8f1f8" strokeWidth="2" strokeLinecap="round">
          {DROPS.map((p, i) => <path key={i} d={`M${p.x} -20l-4 ${p.l}`} style={{ animationDelay: `${p.d}s` }} />)}
        </g>
      </svg>
      <div className="scene-bar">
        <p aria-live="polite">
          {{ waiting: 'It has rained all day.', riding: 'The rain stopped, just long enough.', done: 'Made it to the reception. Here comes the rain again.' }[ride]}
        </p>
        {ride !== 'riding' && (
          <button onClick={ride === 'done' ? () => setRide('waiting') : start}>{ride === 'done' ? 'Go back to the church' : 'Start the carriage ride'}</button>
        )}
      </div>
    </div>
  )
}
