import Ball from './Ball.jsx'
import { photo } from '../data.js'
import Marquee from './Marquee.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" />
      <div className="hero__inner">
        <h1 className="hero__title reveal">
          <span>M<Ball className="hero__ball" />re than</span>
          <span>a game<span className="accent">.</span></span>
        </h1>

        <div className="hero__side reveal">
          <div className="photo hero__photo" style={photo('fede-hero.jpg')} />
          <div className="hero__card-body">
            <p className="hero__age">17 años</p>
            <p className="hero__lead">
              Jugador de revés. 17 años. Finalista en 7ª, con la mira puesta en Primera.
            </p>
            <p className="hero__meta">Fede Hanono — Argentina</p>
          </div>
          <div className="hero__actions">
            <a href="#quien-soy" className="btn btn--primary">Entrar en mi mundo ↓</a>
            <a href="#mi-juego" className="btn btn--ghost">Explorar</a>
          </div>
        </div>
      </div>

      <Marquee
        className="marquee--light"
        items={['Fede Hanono', 'Revés · 17 años · Argentina', 'Finalista 7ª → Primera']}
      />
    </section>
  )
}
