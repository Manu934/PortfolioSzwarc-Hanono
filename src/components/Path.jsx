import Ball from './Ball.jsx'
import Marquee from './Marquee.jsx'
import SectionLabel from './SectionLabel.jsx'
import { timeline } from '../data.js'

export default function Path() {
  return (
    <section className="path" id="el-camino">
      <div className="container">
        <SectionLabel num="03">El camino</SectionLabel>

        <div className="path__head">
          <h2 className="display path__title reveal">
            De la cancha
            <br />
            al
            <br />
            <span className="outline">Mundial.</span>
          </h2>
          <p className="path__intro reveal">
            Hoy soy aficionado. Mañana quiero estar en Primera. Y algún día, vestir la celeste y
            blanca y representar a Argentina en un Mundial.
          </p>
        </div>

        <ol className="timeline">
          {timeline.map((step) => (
            <li
              key={step.title}
              className={`timeline__step reveal${step.current ? ' is-current' : ''}${step.dream ? ' is-dream' : ''}`}
            >
              <span className="timeline__marker">
                {step.current && <Ball className="timeline__ball" />}
              </span>
              <span className="timeline__kicker">{step.kicker}</span>
              <h3 className="timeline__title">{step.title}</h3>
              <p className="timeline__text">{step.text}</p>
              {step.current && <span className="timeline__badge">Estás acá</span>}
            </li>
          ))}
        </ol>
      </div>

      <Marquee className="marquee--dark" items={['Fede Hanono', '17', 'ARG']} />
    </section>
  )
}
