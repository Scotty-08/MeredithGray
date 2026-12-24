import { useState } from 'react'
import { downtown } from '../content.js'

export default function DowntownWindow() {
  const [view, setView] = useState('now')
  const open = downtown[view]
  return (
    <section className="downtown">
      <div className="wrap downtown-grid">
        <div className="window">
          <div className="glass">
            {Object.entries(downtown).map(([k, d]) => (
              <img key={k} src={d.photo} alt={d.alt} aria-hidden={view !== k} data-on={view === k} />
            ))}
          </div>
          <div className="sill" aria-hidden="true" />
        </div>
        <div>
          <h2>My dream was downtown</h2>
          <div className="switch">
            {Object.entries(downtown).map(([k, d]) => (
              <button key={k} aria-pressed={view === k} onClick={() => setView(k)}>{d.button}</button>
            ))}
          </div>
          <div aria-live="polite" className="downtown-text">
            <p>{open.text}</p>
            {open.caption && <p className="note">{open.caption}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
