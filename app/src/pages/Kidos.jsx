import { Link } from 'react-router-dom'
import PhotoTable from '../components/PhotoTable.jsx'
import { kidos } from '../content.js'

export default function Kidos() {
  return (
    <>
      <section className="deck">
        <div className="wrap">
          <div className="deck-head">
            <h1>Kidos</h1>
            <p>{kidos.quote}</p>
          </div>
          <p className="hint">Slide the photos around, or click one to see it bigger.</p>
          <p className="hint touch">Tap a photo to see it bigger.</p>
          <PhotoTable photos={kidos.photos} />
        </div>
      </section>

      {kidos.stories.length > 0 && (
        <section className="wrap stories">
          {kidos.stories.map((s) => (
            <article key={s.title}><h2>{s.title}</h2><p>{s.text}</p></article>
          ))}
        </section>
      )}

      <section className="next wrap">
        <Link to="/my-hubby">Meet my hubby</Link>
        <Link to="/">Back home</Link>
      </section>
    </>
  )
}
