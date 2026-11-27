import { useEffect, useRef } from 'react'
import Ball from './Ball.jsx'
import SectionLabel from './SectionLabel.jsx'
import { timeline } from '../data.js'

// La parte sólida de la línea llega hasta el paso actual (los pasos tienen anchos distintos)
function useDoneLength(listRef) {
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const update = () => {
      const marker = list.querySelector('.is-current .timeline__marker')
      if (!marker) return
      const a = list.getBoundingClientRect()
      const b = marker.getBoundingClientRect()
      const vertical = getComputedStyle(list).flexDirection === 'column' || getComputedStyle(list).display === 'grid'
      const len = vertical ? b.top + b.height / 2 - a.top : b.left + b.width / 2 - a.left
      list.style.setProperty('--done', `${Math.max(0, len)}px`)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(list)
    return () => ro.disconnect()
  }, [listRef])
}

export default function Path() {
  const listRef = useRef(null)
  useDoneLength(listRef)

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
            <span className="path__outline">Mundial.</span>
          </h2>
          <p className="path__intro reveal">
            Hoy soy aficionado. Mañana quiero estar en Primera. Y algún día, vestir la celeste y
            blanca y representar a Argentina en un Mundial.
          </p>
        </div>

        <ol className="timeline reveal" ref={listRef}>
          <li className="timeline__track" aria-hidden="true">
            <span className="timeline__done" />
            <span className="timeline__todo" />
          </li>
          {timeline.map((step) => (
            <li
              key={step.title}
              className={`timeline__step${step.current ? ' is-current' : ''}${step.dream ? ' is-dream' : ''}${
                step.goal ? ' is-goal' : ''
              }`}
            >
              <span className="timeline__marker">
                {step.current && (
                  <span className="timeline__hop">
                    <Ball className="timeline__ball" />
                  </span>
                )}
              </span>
              <span className="timeline__kicker">{step.kicker}</span>
              <h3 className="timeline__title">{step.title}</h3>
              <p className="timeline__text">{step.text}</p>
              {step.current && <span className="timeline__badge">Estás acá</span>}
            </li>
          ))}
        </ol>

        <p className="path__sign reveal">Fede Hanono · 17 · ARG</p>
      </div>
    </section>
  )
}
