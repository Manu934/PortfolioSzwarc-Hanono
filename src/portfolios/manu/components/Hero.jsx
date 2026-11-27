import { useEffect, useState } from 'react'
import Ecg from './Ecg.jsx'
import { heroStats, photo } from '../data.jsx'

// Pulso que varía apenas, como un monitor real
function useBpm() {
  const [bpm, setBpm] = useState(72)
  useEffect(() => {
    const id = setInterval(() => setBpm(70 + Math.round(Math.random() * 4)), 2500)
    return () => clearInterval(id)
  }, [])
  return bpm
}

export default function Hero() {
  const bpm = useBpm()

  return (
    <section className="m-hero" id="top">
      <div className="m-container m-hero__inner">
        <div className="m-hero__copy">
          <p className="m-hero__eyebrow reveal">Portfolio personal · Estudiante de secundaria</p>
          <h1 className="m-hero__title reveal">
            Manu
            <br />
            Szwarc<span className="m-hero__dot" />
          </h1>
          <p className="m-hero__lead reveal">
            Estoy construyendo, desde el aula, el camino hacia la <em>Medicina</em>. Esta es la
            historia de lo que el colegio me enseñó y de hacia dónde voy.
          </p>
          <div className="m-hero__actions reveal">
            <a href="#materias" className="m-btn m-btn--mint">Ver materias →</a>
            <a href="#contacto" className="m-btn m-btn--ghost">Contacto</a>
          </div>
        </div>

        <div className="m-monitor reveal">
          <span className="m-monitor__badge">
            <i /> Promoción 2026
          </span>
          <div className="m-monitor__screen" style={photo('manu-hero.jpg')}>
            <span className="m-monitor__id">ID · MS-2026</span>
            <span className="m-monitor__live">
              <i /> En curso
            </span>
          </div>
          <div className="m-monitor__goal">
            <span>Objetivo</span>
            Medicina · UBA
          </div>
          <div className="m-monitor__vitals">
            <span className="m-monitor__heart">♥</span>
            <span className="m-monitor__bpm">{bpm}</span>
            <span className="m-monitor__unit">BPM</span>
            <Ecg height={44} beatWidth={80} amp={0.6} className="m-monitor__ecg" pulse speed={80} />
          </div>
        </div>
      </div>

      <Ecg height={90} beatWidth={360} amp={1.25} className="m-hero__ecg" pulse speed={260} />

      <div className="m-hero__stats">
        <dl className="m-container">
          {heroStats.map((s) => (
            <div key={s.label} className="m-hero__stat">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
