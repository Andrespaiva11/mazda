import './Catalog.css'

// ── Configura el número de WhatsApp aquí ──
const WA_BASE = 'https://wa.me/573000000000?text='

const encodeMsg = (car) =>
  encodeURIComponent(`Hola, estoy interesado en alquilar un ${car} en Neiva. ¿Está disponible?`)

const CARS = [
  {
    id: 'picanto',
    name: 'Kia Picanto',
    category: 'Económico',
    price: 80000,
    img: '/cars/picanto.jpg',
    features: [
      { icon: '❄️', label: 'Aire acondicionado' },
      { icon: '⚙️', label: 'Transmisión manual' },
      { icon: '👥', label: '5 pasajeros' },
    ],
    tag: 'Más alquilado',
    tagColor: '#1A6FDB',
  },
  {
    id: 'logan',
    name: 'Renault Logan',
    category: 'Sedán',
    price: 90000,
    img: '/cars/logan.jpg',
    features: [
      { icon: '❄️', label: 'Aire acondicionado' },
      { icon: '⚙️', label: 'Transmisión manual' },
      { icon: '👥', label: '5 pasajeros' },
    ],
    tag: null,
  },
  {
    id: 'spark',
    name: 'Chevrolet Spark',
    category: 'Económico',
    price: 75000,
    img: '/cars/spark.jpg',
    features: [
      { icon: '❄️', label: 'Aire acondicionado' },
      { icon: '⚙️', label: 'Transmisión manual' },
      { icon: '👥', label: '5 pasajeros' },
    ],
    tag: 'Mejor precio',
    tagColor: '#25d366',
  },
  {
    id: 'corolla',
    name: 'Toyota Corolla',
    category: 'Sedán Premium',
    price: 140000,
    img: '/cars/corolla.jpg',
    features: [
      { icon: '❄️', label: 'Aire acondicionado' },
      { icon: '🔄', label: 'Transmisión automática' },
      { icon: '👥', label: '5 pasajeros' },
    ],
    tag: 'Premium',
    tagColor: '#FFB800',
  },
  {
    id: 'duster',
    name: 'Renault Duster',
    category: 'SUV',
    price: 160000,
    img: '/cars/duster.jpg',
    features: [
      { icon: '❄️', label: 'Aire acondicionado' },
      { icon: '🔄', label: 'Automático / Manual' },
      { icon: '👥', label: '5 pasajeros' },
    ],
    tag: null,
  },
  {
    id: 'tucson',
    name: 'Hyundai Tucson',
    category: 'SUV Premium',
    price: 190000,
    img: '/cars/tucson.jpg',
    features: [
      { icon: '❄️', label: 'Aire acondicionado' },
      { icon: '🔄', label: 'Transmisión automática' },
      { icon: '👥', label: '5 pasajeros' },
    ],
    tag: 'Lujo',
    tagColor: '#9b59b6',
  },
]

function CarPlaceholder({ name }) {
  return (
    <div className="car-img-placeholder">
      <svg width="56" height="56" viewBox="0 0 72 72" fill="none">
        <path d="M10 48l7-20h38l7 20H10z" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" strokeLinejoin="round"/>
        <circle cx="21" cy="51" r="5" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5"/>
        <circle cx="51" cy="51" r="5" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5"/>
        <path d="M21 34h30" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <span className="car-img-placeholder__name">{name}</span>
      <span className="car-img-placeholder__hint">Coloca imagen en<br/><code>/public/cars/{name.toLowerCase().replace(/\s/g,'-')}.jpg</code></span>
    </div>
  )
}

export default function Catalog() {
  return (
    <section className="catalog" id="catalogo">
      <div className="container">
        <div className="catalog__header">
          <p className="section-tag">🚗 Flota disponible</p>
          <h2 className="section-title">Elige tu carro ideal</h2>
          <p className="section-subtitle">
            Desde opciones económicas hasta SUVs premium. Todos asegurados y en perfectas condiciones.
          </p>
        </div>

        <div className="catalog__grid">
          {CARS.map(car => (
            <article className="car-card" key={car.id} id={`car-${car.id}`}>
              {car.tag && (
                <div className="car-card__tag" style={{ background: car.tagColor }}>
                  {car.tag}
                </div>
              )}

              <div className="car-card__img-wrap">
                <img
                  src={car.img}
                  alt={`${car.name} en alquiler Neiva`}
                  className="car-card__img"
                  onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                  loading="lazy"
                />
                <CarPlaceholder name={car.name} />
              </div>

              <div className="car-card__body">
                <div className="car-card__category">{car.category}</div>
                <h3 className="car-card__name">{car.name}</h3>

                <ul className="car-card__features">
                  {car.features.map((f, i) => (
                    <li key={i} className="car-card__feature">
                      <span className="car-card__feature-icon">{f.icon}</span>
                      {f.label}
                    </li>
                  ))}
                </ul>

                <div className="car-card__footer">
                  <div className="car-card__price">
                    <span className="car-card__price-amount">
                      ${car.price.toLocaleString('es-CO')}
                    </span>
                    <span className="car-card__price-unit">/ día</span>
                  </div>
                  <a
                    href={`${WA_BASE}${encodeMsg(car.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="car-card__btn"
                    id={`reserve-${car.id}`}
                  >
                    Reservar este auto
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
