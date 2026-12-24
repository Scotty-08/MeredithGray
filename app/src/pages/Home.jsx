import { useState } from 'react'
import { Link } from 'react-router-dom'
import family from '../assets/family.webp'
import DowntownWindow from '../components/DowntownWindow.jsx'
import { home, strengths, teaching } from '../content.js'

const Star = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.2L12 18l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z" />
  </svg>
)

export default function Home() {
  const [picked, setPicked] = useState(0)
  return (
    <>
      <header className="hero">
        <img src={family} alt="Meredith, Ted and their two kids with their arms around each other on the red deck" />
        <h1>{home.name}</h1>
      </header>

      <section className="intro wrap">
        <p className="statement">{home.intro}</p>
        <div className="intro-side">
          <p>{home.introMore}</p>
          <p>{home.photoStory}</p>
        </div>
      </section>

      <DowntownWindow />

      <section className="teaching wrap">
        <img className="portrait" src={teaching.photo.src} alt={teaching.photo.alt} />
        <div>
          <h2>Always a teacher</h2>
          {teaching.story.map((t) => <p key={t}>{t}</p>)}
          <ul className="chart">
          {teaching.years.map((y) => (
            <li key={y.label}>
              {y.stars > 0 && (
                <span className="stars">{Array.from({ length: y.stars }, (_, i) => <Star key={i} />)}</span>
              )}
              <span>{y.label}</span>
            </li>
          ))}
        </ul>
        </div>
      </section>

      <section className="wish wrap">
        <p className="statement">{teaching.wish}</p>
        <p>{teaching.belief}</p>
      </section>

      <section className="strengths">
        <div className="wrap">
          <h2>My Gallup strengths</h2>
          <p>Pick one to see where it shows up in my stories.</p>
          <div className="strength-grid">
            <div className="strength-list">
              {strengths.map((s, i) => (
                <button key={s.name} aria-pressed={picked === i} onClick={() => setPicked(i)}>{s.name}</button>
              ))}
            </div>
            <blockquote aria-live="polite" key={picked}>{strengths[picked].quote}</blockquote>
          </div>
        </div>
      </section>

      <section className="next wrap">
        <Link to="/my-hubby">Meet my hubby</Link>
        <Link to="/kidos">See the kidos</Link>
      </section>
    </>
  )
}
