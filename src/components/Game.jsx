import Ball from './Ball.jsx'
import { photo } from '../data.js'
import SectionLabel from './SectionLabel.jsx'

function Court() {
  return (
    <div className="court" aria-hidden="true">
      <div className="court__half court__half--mine" />
      <div className="court__half" />
      <div className="court__line" />
      <Ball className="court__ball" />
    </div>
  )
}

function SmashArc() {
  return (
    <div className="smash-arc reveal" aria-hidden="true">
      <span className="smash-arc__word">Smash</span>
      <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className="smash-arc__svg">
        <path d="M20 280 C 180 -60, 380 -40, 470 60 S 760 250, 980 262" />
      </svg>
      <Ball className="smash-arc__ball" />
      <div className="smash-arc__floor" />
      <p className="smash-arc__caption">El smash · inspirado en Leo Augsburger</p>
    </div>
  )
}

export default function Game() {
  return (
    <section className="game section--light" id="mi-juego">
      <div className="container">
        <SectionLabel num="02">Mi juego</SectionLabel>

        <h2 className="display game__title reveal">
          Juego de revés<span className="accent-dark">.</span>
          <br />
          Mi arma: el smash<span className="accent-dark">.</span>
        </h2>

        <div className="game__grid">
          <div className="photo game__photo reveal" style={photo('fede-juego.jpg')} />

          <article className="card reveal">
            <span className="card__kicker">Posición</span>
            <h3 className="card__title">Revés</h3>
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
              <h3 className="card__title">Smash</h3>
              <p>Mi golpe favorito. El que define el punto. Lo juego inspirado en Leo Augsburger.</p>
            </article>
            <article className="card reveal">
              <span className="card__kicker">Mi referente</span>
              <h3 className="card__title">Leo<br />Augsburger</h3>
              <p>Argentino y uno de los remates más potentes del circuito profesional. Mi referente.</p>
            </article>
          </div>
        </div>

        <SmashArc />
      </div>
    </section>
  )
}
