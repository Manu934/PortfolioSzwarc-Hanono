import Ball from './Ball.jsx'
import { photo } from '../data.js'

// Cancha de pádel en 3D hecha con CSS: piso, líneas, vidrios y una pelotita que va y viene despacio
function Court3D() {
  return (
    <div className="court3d" aria-hidden="true">
      <div className="court3d__floor">
        <span className="court3d__glow" />
        <span className="court3d__line court3d__line--service-a" />
        <span className="court3d__line court3d__line--service-b" />
        <span className="court3d__line court3d__line--center" />
        <span className="court3d__net" />
        <span className="court3d__wall court3d__wall--back" />
        <span className="court3d__wall court3d__wall--front" />
        <span className="court3d__wall court3d__wall--left" />
        <span className="court3d__wall court3d__wall--right" />
        <span className="court3d__rally">
          <span className="court3d__shadow" />
          <span className="court3d__hop">
            <span className="court3d__ball" />
          </span>
        </span>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Court3D />

      <p className="hero__corner hero__corner--left">Portfolio de pádel</p>
      <p className="hero__corner hero__corner--right">Vol. 01 — 2026</p>

      <h1 className="hero__title reveal">
        <span>
          M<Ball className="hero__ball" spin />RE THAN
        </span>
        <span>
          A GAME<span className="hero__square" />
        </span>
      </h1>

      <div className="hero__line" />

      <aside className="hero__side reveal">
        <div className="photo hero__photo" style={photo('fede-hero.jpg')}>
          <span className="hero__age">17 años</span>
          <span className="hero__meta">Fede Hanono — Argentina</span>
        </div>
        <p className="hero__lead">Jugador de revés. 17 años. Finalista en 7ª, con la mira puesta en Primera.</p>
        <div className="hero__actions">
          <a href="#quien-soy" className="btn btn--primary">Entrar en mi mundo ↓</a>
          <a href="#mi-juego" className="btn btn--ghost">Explorar</a>
        </div>
      </aside>

      <ul className="hero__tags">
        <li>Fede Hanono</li>
        <li>Revés · 17 años · Argentina</li>
        <li>Finalista 7ª → Primera</li>
      </ul>
    </section>
  )
}
