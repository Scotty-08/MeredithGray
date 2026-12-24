import { Link } from 'react-router-dom'
import CarriageRide from '../components/CarriageRide.jsx'
import EggHunt from '../components/EggHunt.jsx'
import MossRoseBed from '../components/MossRoseBed.jsx'
import PetalTable from '../components/PetalTable.jsx'
import { hubby } from '../content.js'

const Photo = ({ p, className }) => (
  <figure className={className}>
    <img src={p.src} alt={p.alt} />
    {p.caption && <figcaption>{p.caption}</figcaption>}
  </figure>
)
const Words = ({ title, text }) => (
  <div>
    <h2>{title}</h2>
    {text.map((t) => <p key={t}>{t}</p>)}
  </div>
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
      </section>

      <section className="met">
        <div className="wrap pair even">
          <Words title="A blind date at Anthony’s" text={hubby.meeting} />
          <Words title="Falling for him" text={hubby.falling} />
        </div>
      </section>

      <section className="wrap pair chapter">
        <EggHunt />
        <Words title="The egg hunt" text={hubby.proposal} />
      </section>

      <section className="wrap pair chapter flip">
        <Words title="The carriage ride" text={hubby.wedding} />
        <CarriageRide />
      </section>

      <section className="roses">
        <div className="wrap roses-grid">
          <Words title="The roses he sent" text={[hubby.petals]} />
          <PetalTable />
        </div>
      </section>

      <section className="wrap prom">
        <Photo p={photos.prom} />
        <div>
          <Words title="On our way to prom" text={hubby.prom} />
          <Photo p={photos.couch} />
        </div>
      </section>

      <section className="wrap lodge">
        <Photo p={photos.lodge} />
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
