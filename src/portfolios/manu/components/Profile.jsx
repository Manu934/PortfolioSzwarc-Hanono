import Ecg from './Ecg.jsx'
import SectionLabel from './SectionLabel.jsx'
import { record } from '../data.jsx'

export default function Profile() {
  return (
    <section className="m-section m-section--light" id="perfil">
      <div className="m-container">
        <SectionLabel num="01">Perfil</SectionLabel>
        <h2 className="m-title reveal">
          No es una carrera. <em>Es una vocación.</em>
        </h2>

        <div className="m-profile">
          <div className="m-record reveal">
            <div className="m-record__head">
              <span>Historia clínica</span>
              <span>Nº 0001</span>
            </div>
            <dl className="m-record__body">
              {record.map((r) => (
                <div key={r.label} className="m-record__row">
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
            </dl>
            <div className="m-record__ecg">
              <Ecg height={50} beatWidth={136} amp={0.9} pulse speed={110} />
            </div>
          </div>

          <blockquote className="m-why reveal">
            <p className="m-why__kicker">Motivo de consulta · ¿Por qué Medicina?</p>
            <span className="m-why__mark" aria-hidden="true">“</span>
            <p className="m-why__text">
              Siempre me interesó entender cómo funciona el cuerpo humano. Quiero estudiar
              Medicina para convertir esa curiosidad en algo útil: estar para las personas cuando
              más lo necesitan.
            </p>
            <footer className="m-why__author">— Manu Szwarc</footer>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
