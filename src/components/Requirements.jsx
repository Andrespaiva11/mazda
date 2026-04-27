import './Requirements.css'

const DOCS = [
  { icon: '🪪', label: 'Cédula de ciudadanía vigente' },
  { icon: '🚗', label: 'Licencia de conducción vigente (categoría B1)' },
  { icon: '💳', label: 'Tarjeta de crédito o débito a tu nombre' },
]

const REQS = [
  { icon: '🎂', label: 'Edad mínima', value: '21 años' },
  { icon: '📆', label: 'Experiencia mínima', value: '2 años de licencia' },
  { icon: '💰', label: 'Depósito de garantía', value: 'Desde $200.000 (reembolsable)' },
  { icon: '⏱️', label: 'Tiempo mínimo de alquiler', value: '1 día (24 horas)' },
]

export default function Requirements() {
  return (
    <section className="requirements" id="requisitos">
      <div className="container">
        <div className="requirements__header">
          <p className="section-tag">📋 Lo que necesitas</p>
          <h2 className="section-title">Requisitos para alquilar</h2>
          <p className="section-subtitle">
            El proceso es sencillo. Estos son los únicos documentos que necesitas presentar.
          </p>
        </div>

        <div className="requirements__grid">
          <div className="req-box">
            <h3 className="req-box__title">Documentos requeridos</h3>
            <ul className="req-list">
              {DOCS.map((d, i) => (
                <li key={i} className="req-list__item">
                  <span className="req-list__icon">{d.icon}</span>
                  <span>{d.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="req-box">
            <h3 className="req-box__title">Condiciones generales</h3>
            <ul className="req-conditions">
              {REQS.map((r, i) => (
                <li key={i} className="req-condition">
                  <span className="req-condition__icon">{r.icon}</span>
                  <div>
                    <span className="req-condition__label">{r.label}</span>
                    <span className="req-condition__value">{r.value}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="requirements__note">
          <span>💡</span>
          <p>¿Tienes dudas sobre los requisitos? Escríbenos por WhatsApp y te respondemos de inmediato.</p>
        </div>
      </div>
    </section>
  )
}
