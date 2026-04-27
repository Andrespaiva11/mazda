import './Hero.css'

const WA_LINK = 'https://wa.me/573000000000?text=Hola%2C%20estoy%20interesado%20en%20alquilar%20un%20carro%20en%20Neiva'

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__bg-grid" aria-hidden="true"/>
      <div className="hero__bg-glow" aria-hidden="true"/>

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot"/>
            Disponible en Neiva · Huila, Colombia
          </div>

          <h1 className="hero__title">
            Alquiler de carros en<br/>
            <span className="hero__title-highlight">Neiva</span> al mejor precio
          </h1>

          <p className="hero__subtitle">
            Reserva fácil, entrega rápida y sin complicaciones.
            Autos modernos, asegurados y listos para cuando los necesitas.
          </p>

          <div className="hero__actions">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="btn-whatsapp hero__btn-main" id="hero-whatsapp-btn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.119.553 4.107 1.523 5.83L.057 23.999l6.305-1.654A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.89a9.847 9.847 0 01-5.031-1.378l-.361-.214-3.741.981.999-3.648-.235-.374A9.861 9.861 0 012.11 12C2.11 6.55 6.55 2.11 12 2.11c5.45 0 9.89 4.44 9.89 9.89 0 5.45-4.44 9.89-9.89 9.89z"/>
              </svg>
              Reservar por WhatsApp
            </a>
            <a href="#catalogo" className="hero__btn-secondary">
              Ver autos disponibles
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-num">+200</span>
              <span className="hero__stat-label">Clientes felices</span>
            </div>
            <div className="hero__stat-divider"/>
            <div className="hero__stat">
              <span className="hero__stat-num">6+</span>
              <span className="hero__stat-label">Modelos disponibles</span>
            </div>
            <div className="hero__stat-divider"/>
            <div className="hero__stat">
              <span className="hero__stat-num">24/7</span>
              <span className="hero__stat-label">Atención WhatsApp</span>
            </div>
          </div>
        </div>

        {/* ── Imagen Hero ── */}
        <div className="hero__image-wrap">
          <img
            src="/hero.jpg"
            alt="Autos de alquiler en Neiva Colombia"
            className="hero__car-img"
          />
          <div className="hero__image-badge hero__image-badge--top">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#25d366">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Autos asegurados
          </div>
          <div className="hero__image-badge hero__image-badge--bottom">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFB800" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 6v6l4 2" strokeLinecap="round"/>
            </svg>
            Entrega en el día
          </div>
        </div>
      </div>

      {/* wave divider */}
      <div className="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
          <path d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z" fill="#0f1629"/>
        </svg>
      </div>
    </section>
  )
}
