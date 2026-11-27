import { photo } from '../data.js'
import SectionLabel from './SectionLabel.jsx'

// Media cancha vista desde arriba: mi lado (revés) a la izquierda
function Court() {
  return (
    <div className="court" aria-hidden="true">
      <div className="court__half court__half--mine" />
      <div className="court__half court__half--drive" />
      <span className="court__center" />
      <span className="court__service" />
      <span className="court__glass" />
      <span className="court__ball" />
    </div>
  )
}

// Trayectoria del smash: la pelota baja, pica y sale por arriba
const SMASH_PATH = 'M528 80 L940 544 L1302 108'

const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function SmashArc() {
  return (
    <div className="smash" aria-hidden="true">
      <svg className="smash__svg" viewBox="0 0 1344 624" preserveAspectRatio="xMidYMax meet">
        <text className="smash__word" x="672" y="645" textAnchor="middle">
          SMASH
        </text>
        <path className="smash__dots" d="M41 518 C 90 330, 190 150, 336 80" />
        <path className="smash__dots" d={SMASH_PATH} />
        <path className="smash__dots" d="M660 476 V 548" />
        <line className="smash__floor" x1="0" y1="550" x2="1344" y2="550" />
        <ellipse className="smash__ring" cx="940" cy="548" rx="70" ry="12" />
        {/* Con "reducir movimiento" la pelota queda quieta donde está en el diseño */}
        <g className="smash__ball" transform={reducedMotion ? 'translate(598 140)' : undefined}>
          <circle r="24" className="smash__ball-body" />
          <path d="M-19 -14 C -9 -6, -9 6, -19 14 M19 -14 C 9 -6, 9 6, 19 14" className="smash__ball-seam" />
          {!reducedMotion && (
            <animateMotion
              dur="4.5s"
              repeatCount="indefinite"
              path="M598 140 L940 524 L1302 108"
              keyPoints="0;0;0.48;1;1"
              keyTimes="0;0.45;0.62;0.85;1"
              calcMode="linear"
            />
          )}
          {!reducedMotion && (
            <animate
              attributeName="opacity"
              values="1;1;1;0;0;1"
              keyTimes="0;0.45;0.8;0.86;0.97;1"
              dur="4.5s"
              repeatCount="indefinite"
            />
          )}
        </g>
      </svg>
      <p className="smash__caption">El smash · inspirado en Leo Augsburger</p>
    </div>
  )
}

export default function Game() {
  return (
    <section className="game section--light" id="mi-juego">
      <div className="container">
        <SectionLabel num="02">Mi juego</SectionLabel>

        <h2 className="display game__title reveal">
          Juego de revés.
          <br />
          Mi arma: el smash.
        </h2>

        <div className="game__grid">
          <div className="photo game__photo reveal" style={photo('fede-juego.jpg')} />

          <article className="card card--court reveal">
            <span className="card__kicker">Posición</span>
            <h3 className="card__title card__title--xl">Revés</h3>
            <p>Juego del lado izquierdo de la cancha: el lado del revés.</p>
            <Court />
            <div className="card__legend">
              <span>◀ Revés · mi lado</span>
              <span>Drive</span>
            </div>
          </article>

          <div className="game__stack">
            <article className="card card--green reveal">
              <span className="card__kicker">Golpe favorito</span>
              <h3 className="card__title card__title--xl">Smash</h3>
              <p>Mi golpe favorito. El que define el punto. Lo juego inspirado en Leo Augsburger.</p>
            </article>
            <article className="card reveal">
              <span className="card__kicker">Mi referente</span>
              <h3 className="card__title">
                Leo
                <br />
                Augsburger
              </h3>
              <p>Argentino y uno de los remates más potentes del circuito profesional. Mi referente.</p>
            </article>
          </div>
        </div>
      </div>

      <div className="container">
        <SmashArc />
      </div>
      <div className="stripe" aria-hidden="true" />
    </section>
  )
}
