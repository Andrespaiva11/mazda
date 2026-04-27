import './Testimonials.css'

const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Camila Rodríguez',
    city: 'Neiva, Huila',
    rating: 5,
    avatar: 'CR',
    text: 'Excelente servicio. Alquilé un Kia Picanto para un viaje de trabajo y el proceso fue súper fácil por WhatsApp. El carro llegó limpio y en perfectas condiciones. Definitivamente vuelvo.',
    date: 'Marzo 2025',
  },
  {
    id: 't2',
    name: 'Andrés Perdomo',
    city: 'Bogotá (viaje a Neiva)',
    rating: 5,
    avatar: 'AP',
    text: 'Vine de visita a Neiva y necesitaba un carro por tres días. Me atendieron rápido, el precio fue justo y la camioneta Duster era perfecta para recorrer la región. ¡100% recomendado!',
    date: 'Febrero 2025',
  },
  {
    id: 't3',
    name: 'Laura Bermúdez',
    city: 'Neiva, Huila',
    rating: 5,
    avatar: 'LB',
    text: 'Me sorprendió lo sencillo que fue todo. Escribí por WhatsApp, me confirmaron en minutos y al día siguiente tenía el carro listo. El Corolla estaba impecable. Muy profesionales.',
    date: 'Enero 2025',
  },
]

function Stars({ count }) {
  return (
    <div className="stars" aria-label={`${count} estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24"
          fill={i < count ? '#FFB800' : 'rgba(255,255,255,0.15)'}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonios">
      <div className="container">
        <div className="testimonials__header">
          <p className="section-tag">⭐ Opiniones</p>
          <h2 className="section-title">Lo que dicen nuestros clientes</h2>
          <p className="section-subtitle">
            Más de 200 clientes satisfechos en Neiva y sus alrededores.
          </p>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map(t => (
            <div className="testimonial-card" key={t.id}>
              <div className="testimonial-card__top">
                <div className="testimonial-card__avatar">{t.avatar}</div>
                <div>
                  <p className="testimonial-card__name">{t.name}</p>
                  <p className="testimonial-card__city">{t.city}</p>
                </div>
                <Stars count={t.rating}/>
              </div>
              <p className="testimonial-card__text">"{t.text}"</p>
              <p className="testimonial-card__date">{t.date}</p>
            </div>
          ))}
        </div>

        <div className="testimonials__rating-summary">
          <div className="rating-big">5.0</div>
          <div>
            <Stars count={5}/>
            <p>Calificación promedio · Google Reviews</p>
          </div>
        </div>
      </div>
    </section>
  )
}
