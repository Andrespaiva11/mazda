import './Footer.css'

const WA_LINK = 'https://wa.me/573000000000?text=Hola%2C%20estoy%20interesado%20en%20alquilar%20un%20carro%20en%20Neiva'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="#1A6FDB"/>
              <path d="M5 18l2.5-7h13L23 18H5z" fill="white" opacity=".9"/>
              <circle cx="9" cy="19.5" r="2" fill="white"/>
              <circle cx="19" cy="19.5" r="2" fill="white"/>
              <path d="M8 14h12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>RentaCar<strong>Neiva</strong></span>
          </div>
          <p className="footer__tagline">
            Alquiler de carros en Neiva, Huila.<br/>
            Rápido, confiable y al mejor precio.
          </p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="footer__wa">
            +57 300 000 0000
          </a>
        </div>

        <div className="footer__links-col">
          <h4>Navegación</h4>
          <ul>
            <li><a href="#catalogo">Autos disponibles</a></li>
            <li><a href="#beneficios">Beneficios</a></li>
            <li><a href="#requisitos">Requisitos</a></li>
            <li><a href="#testimonios">Opiniones</a></li>
            <li><a href="#ubicacion">Ubicación</a></li>
          </ul>
        </div>

        <div className="footer__links-col">
          <h4>Autos</h4>
          <ul>
            <li><a href="#car-picanto">Kia Picanto</a></li>
            <li><a href="#car-logan">Renault Logan</a></li>
            <li><a href="#car-spark">Chevrolet Spark</a></li>
            <li><a href="#car-corolla">Toyota Corolla</a></li>
            <li><a href="#car-duster">Renault Duster</a></li>
            <li><a href="#car-tucson">Hyundai Tucson</a></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© {year} RentaCar Neiva · Todos los derechos reservados · Neiva, Huila, Colombia</p>
          <p>Alquiler de carros en Neiva · Renta de autos Neiva · Arriendo de carros Huila</p>
        </div>
      </div>
    </footer>
  )
}
