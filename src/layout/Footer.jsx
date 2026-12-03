import { Link } from 'react-router-dom'
import logo from '../img/footer_logo.svg'

function Footer() {
  return (
    <footer className="footer">
      <Link to="/">
        <img className="footer_logo" src={logo} alt="Kasa" />
      </Link>
      <p className="footer_text">© 2020 Kasa. All rights reserved</p>
    </footer>
  )
}

export default Footer
