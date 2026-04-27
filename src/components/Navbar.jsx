import { useState, useEffect } from 'react'
import './Navbar.css'

const WA_LINK = 'https://wa.me/573000000000?text=Hola%2C%20estoy%20interesado%20en%20alquilar%20un%20carro%20en%20Neiva'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { label: 'Autos', href: '#catalogo' },
    { label: 'Beneficios', href: '#beneficios' },
    { label: 'Requisitos', href: '#requisitos' },
    { label: 'Testimonios', href: '#testimonios' },
    { label: 'Ubicación', href: '#ubicacion' },
  ]

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#" className="navbar__logo" aria-label="RentaCar Neiva">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="8" fill="#1A6FDB"/>
            <path d="M5 18l2.5-7h13L23 18H5z" fill="white" opacity=".9"/>
            <circle cx="9" cy="19.5" r="2" fill="white"/>
            <circle cx="19" cy="19.5" r="2" fill="white"/>
            <path d="M8 14h12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span>RentaCar<strong>Neiva</strong></span>
        </a>

        <nav className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
          {navLinks.map(l => (
            <a key={l.label} href={l.href} className="navbar__link"
              onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            className="navbar__cta" onClick={() => setMenuOpen(false)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.119.553 4.107 1.523 5.83L.057 23.999l6.305-1.654A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.89a9.847 9.847 0 01-5.031-1.378l-.361-.214-3.741.981.999-3.648-.235-.374A9.861 9.861 0 012.11 12C2.11 6.55 6.55 2.11 12 2.11c5.45 0 9.89 4.44 9.89 9.89 0 5.45-4.44 9.89-9.89 9.89z"/>
            </svg>
            Reservar
          </a>
        </nav>

        <button className={`navbar__hamburger${menuOpen ? ' active' : ''}`}
          aria-label="Menú" onClick={() => setMenuOpen(!menuOpen)}>
          <span/><span/><span/>
        </button>
      </div>
    </header>
  )
}
