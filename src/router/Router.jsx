import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from '../layout/Header'
import Footer from '../layout/Footer'
import Home from '../pages/Home'
import About from '../pages/About'
import Logement from '../pages/Logement'
import NotFound from '../pages/NotFound'

function Router() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/logement/:id" element={<Logement />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default Router