import { Link } from 'react-router-dom'

function Card ({ id, title, cover }) {
  return (
    <div className="card">
        <Link to={`/logement/${id}`} className="card_link">
            <img className="card_image" src={cover} alt={title} loading="lazy" />
            <h2 className="card_title">{title}</h2>
        </Link>
    </div>
  )
}

export default Card