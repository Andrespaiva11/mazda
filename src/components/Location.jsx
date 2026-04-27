import './Location.css'

export default function Location() {
  return (
    <section className="location" id="ubicacion">
      <div className="container">
        <div className="location__header">
          <p className="section-tag">📍 Dónde estamos</p>
          <h2 className="section-title">Servicio en toda Neiva, Huila</h2>
          <p className="section-subtitle">
            Entregamos y recogemos en cualquier punto de Neiva, incluido el aeropuerto
            Benito Salas (NVA).
          </p>
        </div>

        <div className="location__grid">
          <div className="location__map">
            <iframe
              title="Ubicación RentaCar Neiva"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63777.76!2d-75.3167!3d2.9273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3b7b6c2f6f6b0b%3A0x4d3a5e7c8a9b2c1d!2sNeiva%2C%20Huila%2C%20Colombia!5e0!3m2!1ses!2sco!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="location__info">
            <div className="location__item">
              <div className="location__item-icon">📍</div>
              <div>
                <h4>Ciudad</h4>
                <p>Neiva, Huila — Colombia</p>
              </div>
            </div>
            <div className="location__item">
              <div className="location__item-icon">✈️</div>
              <div>
                <h4>Aeropuerto</h4>
                <p>Entrega en Aeropuerto Benito Salas (NVA)</p>
              </div>
            </div>
            <div className="location__item">
              <div className="location__item-icon">🕐</div>
              <div>
                <h4>Horario de atención</h4>
                <p>Lunes a Domingo · 7:00 am – 9:00 pm</p>
              </div>
            </div>
            <div className="location__item">
              <div className="location__item-icon">📱</div>
              <div>
                <h4>WhatsApp</h4>
                <p>+57 300 000 0000</p>
              </div>
            </div>
            <div className="location__coverage">
              <h4>Zonas de cobertura</h4>
              <div className="location__tags">
                {['Neiva Centro','San Alfonso','Caquetá','Tello','Rivera','Palermo','La Plata','Aeropuerto NVA'].map(z => (
                  <span key={z} className="location__tag">{z}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
