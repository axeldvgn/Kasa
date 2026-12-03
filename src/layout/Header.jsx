import { Link, NavLink } from 'react-router-dom'
import logo from '../img/logo.svg'

function Header() {
  return (
    <header className="header">
      <Link to="/">
        <img className="header_logo" src={logo} alt="Kasa" />
      </Link>
      <nav>
        <ul className="header_nav">
          <li>
            <NavLink to="/" end className="header_link">Accueil</NavLink>
          </li>
          <li>
            <NavLink to="/a-propos" className="header_link">A Propos</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
