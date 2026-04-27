import './Benefits.css'

const BENEFITS = [
  {
    id: 'delivery',
    icon: '🚗',
    title: 'Entrega rápida en Neiva',
    description: 'Llevamos el carro hasta donde estés en Neiva o el aeropuerto Benito Salas.',
    color: '#1A6FDB',
  },
  {
    id: 'price',
    icon: '💰',
    title: 'Precios competitivos',
    description: 'Tarifas transparentes desde $75.000/día. Sin costos ocultos ni letras pequeñas.',
    color: '#FFB800',
  },
  {
    id: 'insured',
    icon: '🛡️',
    title: 'Autos 100% asegurados',
    description: 'Toda nuestra flota cuenta con SOAT vigente y seguro todo riesgo incluido.',
    color: '#25d366',
  },
  {
    id: 'support',
    icon: '💬',
    title: 'Atención por WhatsApp',
    description: 'Respuesta inmediata. Reserva y recibe confirmación en minutos.',
    color: '#9b59b6',
  },
]

export default function Benefits() {
  return (
    <section className="benefits" id="beneficios">
      <div className="benefits__bg-accent" aria-hidden="true"/>
      <div className="container">
        <div className="benefits__header">
          <p className="section-tag">✅ ¿Por qué elegirnos?</p>
          <h2 className="section-title">Todo listo para que tú<br/>solo pienses en manejar</h2>
        </div>
        <div className="benefits__grid">
          {BENEFITS.map(b => (
            <div className="benefit-card" key={b.id} id={`benefit-${b.id}`}>
              <div className="benefit-card__icon" style={{ '--accent-color': b.color }}>
                <span>{b.icon}</span>
              </div>
              <h3 className="benefit-card__title">{b.title}</h3>
              <p className="benefit-card__desc">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
