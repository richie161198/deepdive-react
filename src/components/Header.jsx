import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isConsultation = location.pathname === '/consultation'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleNavClick(hash) {
    setMenuOpen(false)
    if (location.pathname !== '/') {
      navigate('/' + hash)
    } else {
      const el = document.querySelector(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (isConsultation) {
    return (
      <header className="site-header scrolled">
        <div className="container nav-wrap">
          <Link className="brand" to="/" aria-label="Deep Dive Consulting home">
            <img src="/sd.png" alt="Deep Dive Consulting logo" style={{ width: 82, height: 41 }} />
          </Link>
          <Link className="btn btn-outline consultation-header-link" to="/">Back to Home</Link>
        </div>
      </header>
    )
  }

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="container nav-wrap">
        <Link className="brand" to="/" aria-label="Deep Dive Consulting home">
          <img src="/sd.png" alt="Deep Dive Consulting logo" style={{ width: 82, height: 41 }} />
        </Link>
        <nav className={`main-nav${menuOpen ? ' open' : ''}`}>
          <button className="nav-link-btn" onClick={() => handleNavClick('#about')}>About</button>
          <button className="nav-link-btn" onClick={() => handleNavClick('#services')}>Services</button>
          <button className="nav-link-btn" onClick={() => handleNavClick('#how-we-work')}>How we work</button>
          <button className="nav-link-btn" onClick={() => handleNavClick('#faq')}>FAQ</button>
          <Link to="/consultation" onClick={() => setMenuOpen(false)}>Contact Us</Link>
        </nav>
        <button className="mobile-nav-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu">
          {menuOpen ? '✕' : 'Menu'}
        </button>
      </div>
    </header>
  )
}
