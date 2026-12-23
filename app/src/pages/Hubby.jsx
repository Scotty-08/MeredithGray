import { Link } from 'react-router-dom'
import MossRoseBed from '../components/MossRoseBed.jsx'
import PetalTable from '../components/PetalTable.jsx'
import { hubby } from '../content.js'

const Photo = ({ p, className }) => (
  <figure className={className}>
    <img src={p.src} alt={p.alt} />
    {p.caption && <figcaption>{p.caption}</figcaption>}
  </figure>
)

export default function Hubby() {
  const { photos } = hubby
  return (
    <>
      <header className="garden">
        <div className="wrap garden-head">
          <h1>My Hubby</h1>
          <p>{hubby.garden}</p>
        </div>
        <MossRoseBed />
      </header>

      <section className="wrap oasis">
        <p className="statement">{hubby.oasis}</p>
        <Photo p={photos.lodge} />
      </section>

      <section className="roses">
        <div className="wrap roses-grid">
          <div>
            <h2>The roses he sent</h2>
            <p>{hubby.petals}</p>
          </div>
          <PetalTable />
        </div>
      </section>

      <section className="wrap prom">
        <Photo p={photos.prom} className="tall" />
        <div>
          <h2>On our way to prom</h2>
          {hubby.prom.map((t) => <p key={t}>{t}</p>)}
          <Photo p={photos.couch} />
        </div>
      </section>

      {hubby.letter && (
        <section className="wrap letter">
          <h2>Dear Ted</h2>
          <p>{hubby.letter}</p>
        </section>
      )}

      <section className="next wrap">
        <Link to="/kidos">See the kidos</Link>
        <Link to="/">Back home</Link>
      </section>
    </>
  )
}
