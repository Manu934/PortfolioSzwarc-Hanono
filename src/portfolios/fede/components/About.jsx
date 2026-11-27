import Ball from './Ball.jsx'
import SectionLabel from './SectionLabel.jsx'
import { stats, profile, photo } from '../data.js'

export default function About() {
  return (
    <section className="about section--light" id="quien-soy">
      <div className="container">
        <SectionLabel num="01">Quién soy</SectionLabel>

        <h2 className="display about__title reveal">
          Este es
          <br />
          mi juego.
        </h2>

        <div className="about__name reveal">
          <span className="about__first">Fede</span>
          <span className="about__last">
            Hanon
            <Ball className="about__ball" spin />
          </span>
        </div>

        <div className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stats__item reveal">
              <span className={`stats__value${s.accent ? ' stats__value--accent' : ''}`}>{s.value}</span>
              <span className="stats__label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="about__grid">
          <div className="photo about__photo reveal" style={photo('fede-retrato.jpg')} />

          <div className="about__text reveal">
            <p className="about__lead">
              Tengo 17 años, soy argentino y juego de revés. Empecé hace cuatro años por mi hermano y
              desde entonces no paré: juego dos veces todas las semanas.
            </p>
            <p className="about__body">
              En mi primer torneo de 7ª llegué a la final. Mi objetivo es llegar a Primera y, algún
              día, representar a Argentina en un Mundial.
            </p>

            <dl className="profile">
              {profile.map((row) => (
                <div key={row.label} className="profile__cell">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="photo about__thumb" style={photo('fede-paleta.jpg')} />
          </div>
        </div>
      </div>
    </section>
  )
}
