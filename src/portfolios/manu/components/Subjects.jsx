import { useState } from 'react'
import SectionLabel from './SectionLabel.jsx'
import { subjects } from '../data.jsx'

const MINT = 'var(--m-mint)'
const BLUE = 'var(--m-blue)'

function Icon({ type }) {
  if (type === 'dna') {
    const rungs = [0, 1, 2, 3, 4, 5, 6, 7]
    return (
      <svg viewBox="0 0 80 100" className="m-icon">
        {rungs.map((i) => {
          const y = 10 + i * 11
          const w = Math.abs(Math.cos((i / 7) * Math.PI * 1.5)) * 22 + 4
          return (
            <g key={i} className="m-icon__rung" style={{ animationDelay: `${i * -0.45}s` }}>
              <line x1={40 - w} y1={y} x2={40 + w} y2={y} stroke={BLUE} strokeWidth="1.5" />
              <circle cx={40 - w} cy={y} r="3.5" fill={i % 2 ? MINT : BLUE} />
              <circle cx={40 + w} cy={y} r="3.5" fill={i % 2 ? BLUE : MINT} />
            </g>
          )
        })}
      </svg>
    )
  }
  if (type === 'molecule') {
    return (
      <svg viewBox="0 0 100 100" className="m-icon m-icon--molecule">
        <g className="m-icon__orbit">
        <g stroke={BLUE} strokeWidth="3">
          <line x1="50" y1="52" x2="50" y2="22" />
          <line x1="50" y1="52" x2="24" y2="68" />
          <line x1="50" y1="52" x2="76" y2="68" />
        </g>
        <circle cx="50" cy="20" r="8" fill={BLUE} />
        <circle cx="22" cy="70" r="8" fill={BLUE} />
        <circle cx="78" cy="70" r="8" fill={BLUE} />
        </g>
        <circle cx="50" cy="52" r="12" fill={MINT} className="m-icon__core" />
      </svg>
    )
  }
  if (type === 'wave') {
    const wave = (phase) => {
      let d = ''
      // Dos períodos de más para poder desplazarla en loop
      for (let x = 0; x <= 168; x += 2) {
        const y = 50 + Math.sin((x / 100) * Math.PI * 6 + phase) * 14
        d += `${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)} `
      }
      return d
    }
    return (
      <svg viewBox="0 0 100 100" className="m-icon m-icon--wave">
        <g className="m-icon__flow">
          <path d={wave(0)} fill="none" stroke={MINT} strokeWidth="3" />
          <path d={wave(Math.PI)} fill="none" stroke={BLUE} strokeWidth="3" />
        </g>
      </svg>
    )
  }
  const bars = [30, 52, 40, 72, 58]
  return (
    <svg viewBox="0 0 100 100" className="m-icon">
      {bars.map((h, i) => (
        <rect
          key={i}
          className="m-icon__bar"
          style={{ animationDelay: `${0.15 + i * 0.08}s` }}
          x={14 + i * 15}
          y={84 - h}
          width="10"
          height={h}
          fill={i === 3 ? MINT : BLUE}
        />
      ))}
      <line x1="8" y1="85" x2="92" y2="85" stroke="var(--m-navy)" strokeWidth="2" />
    </svg>
  )
}

function SubjectCard({ s, i }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <button
      type="button"
      className={`m-flip reveal${flipped ? ' is-flipped' : ''}`}
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`${s.name}: ver relación con la medicina`}
    >
      <div className="m-flip__inner">
        <div className="m-flip__face m-flip__front">
          <span className="m-flip__num">0{i + 1}</span>
          <div className="m-flip__art">
            <Icon type={s.icon} />
          </div>
          <h3 className="m-flip__name">{s.name}</h3>
          <p className="m-flip__sub">{s.sub}</p>
          <span className="m-flip__more">Ver relación →</span>
        </div>
        <div className="m-flip__face m-flip__back">
          <span className="m-flip__kicker">En medicina</span>
          <p className="m-flip__medicine">{s.medicine}</p>
          <p className="m-flip__note">{s.note}</p>
        </div>
      </div>
    </button>
  )
}

export default function Subjects() {
  return (
    <section className="m-section m-section--soft" id="materias">
      <div className="m-container">
        <SectionLabel num="03">Materias</SectionLabel>
        <h2 className="m-title reveal">
          Lo que estudio hoy, <em>lo que voy a usar mañana.</em>
        </h2>
        <p className="m-subtitle m-subtitle--dark reveal">
          Pasá el mouse o tocá cada materia para ver su relación con la medicina.
        </p>

        <div className="m-score reveal">
          <span className="m-score__num">0</span>
          <p>pruebas desaprobadas en Biología, Química, Física y Matemática en toda la secundaria.</p>
        </div>

        <div className="m-subjects">
          {subjects.map((s, i) => (
            <SubjectCard key={s.name} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
