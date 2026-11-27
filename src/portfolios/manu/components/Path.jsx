import SectionLabel from './SectionLabel.jsx'
import { timeline } from '../data.jsx'

// Tramo de la línea de vida: un trazo vertical con un latido en zigzag
function Beat({ state }) {
  return (
    <span className="m-path__beat" aria-hidden="true">
      <span className="m-path__wire m-path__wire--top" />
      <svg viewBox="0 0 30 74">
        <circle cx="15" cy="8" r={state === 'current' ? 6 : 4.5} />
        <path d="M15 14 V20 L5 34 L25 52 L15 62 V74" />
      </svg>
      <span className="m-path__wire" />
    </span>
  )
}

export default function Path() {
  return (
    <section className="m-section m-section--dark" id="trayectoria">
      <div className="m-container">
        <SectionLabel num="02" tone="mint">Trayectoria</SectionLabel>
        <h2 className="m-title m-title--light reveal">
          Cada etapa, <em>un latido.</em>
        </h2>
        <p className="m-subtitle reveal">Del primer día de secundaria a la meta: ser médico.</p>

        <ol className="m-path">
          {timeline.map((step, i) => (
            <li key={i} className={`m-path__step is-${step.state} reveal`}>
              <Beat state={step.state} />
              <div className="m-path__body">
                <span className="m-path__kicker">{step.kicker}</span>
                <h3 className="m-path__title">{step.title}</h3>
                <p className="m-path__text">{step.text}</p>
                {step.state === 'current' && <span className="m-path__badge">Estás acá</span>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
