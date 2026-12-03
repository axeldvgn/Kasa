import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="notfound">
      <h2 className="notfound_title">404</h2>
      <p className="notfound_text">Oups! La page que vous demandez n'existe pas.</p>
      <Link to="/" className="notfound_link">Retourner sur la page d'accueil</Link>
    </section>
  )
}

export default NotFound
