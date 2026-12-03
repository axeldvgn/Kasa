import logements from '../data/logements.json'
import { useParams, Navigate } from 'react-router-dom'
import Collapse from '../components/Collapse'
import Gallery from '../components/Gallery'
import Tags from '../components/Tags'
import Host from '../components/Host'
import Rating from '../components/Rating'

function Logement() {
  const { id } = useParams()
  const logement = logements.find((logement) => logement.id === id)
  if (!logement) {
    return <Navigate to="/not-found" />
  }
  return (
    <section className="logement">
      <Gallery pictures={logement.pictures} title={logement.title} />
      <div className="logement_infos">
        <div className="logement_main">
          <h2 className="logement_title">{logement.title}</h2>
          <p className="logement_location">{logement.location}</p>
          <Tags tags={logement.tags} />
        </div>
        <div className="logement_side">
          <Host name={logement.host.name} picture={logement.host.picture} />
          <Rating rating={logement.rating} />
        </div>
      </div>
      <div className="logement_collapses">
        <Collapse title="Description">
          <p>{logement.description}</p>
        </Collapse>
        <Collapse title="Équipements">
          <ul>
            {logement.equipments.map((equipment) => (
              <li key={equipment}>{equipment}</li>
            ))}
          </ul>
        </Collapse>
      </div>
    </section>
  )
}

export default Logement
