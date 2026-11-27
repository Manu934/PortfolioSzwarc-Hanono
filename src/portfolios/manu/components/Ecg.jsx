import { useEffect, useRef, useState } from 'react'

// Línea de electrocardiograma en SVG. Se dibuja al ancho real del contenedor
// (un latido cada `beatWidth` px), así nunca se deforma.
// `from` (0 a 1): hasta dónde la línea va plana antes de empezar los latidos.
export function ecgPath(width, height, beatWidth, amp = 1, from = 0) {
  const start = width * from
  const beats = Math.max(1, Math.round((width - start) / beatWidth))
  const b = height / 2
  const u = (width - start) / beats
  let d = `M0 ${b}`
  for (let i = 0; i < beats; i++) {
    const x = start + i * u
    const p = (f) => (x + f * u).toFixed(1)
    d +=
      ` L${p(0.14)} ${b}` +
      ` Q${p(0.18)} ${b - 5 * amp} ${p(0.22)} ${b}` + // onda P
      ` L${p(0.3)} ${b}` +
      ` L${p(0.33)} ${b + 6 * amp}` + // Q
      ` L${p(0.37)} ${b - 30 * amp}` + // R
      ` L${p(0.41)} ${b + 16 * amp}` + // S
      ` L${p(0.44)} ${b}` +
      ` L${p(0.54)} ${b}` +
      ` Q${p(0.61)} ${b - 11 * amp} ${p(0.68)} ${b}` + // onda T
      ` L${p(1)} ${b}`
  }
  return d
}

const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * pulse: un tramo brillante con un punto recorre la línea (como un monitor).
 * speed: px por segundo del recorrido.
 */
export default function Ecg({
  height = 80,
  beatWidth = 300,
  amp = 1,
  from = 0,
  className = '',
  pulse = false,
  speed = 240,
}) {
  const ref = useRef(null)
  const [width, setWidth] = useState(1200)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setWidth(Math.max(40, Math.round(el.getBoundingClientRect().width)))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const d = ecgPath(width, height, beatWidth, amp, from)
  const dur = `${(width / speed).toFixed(2)}s`
  const animate = pulse && !reducedMotion

  return (
    <svg ref={ref} className={`ecg ${className}`} viewBox={`0 0 ${width} ${height}`} height={height} aria-hidden="true">
      <path className="ecg__line" d={d} pathLength="1" />
      {animate && (
        <>
          <path className="ecg__trace" d={d} pathLength="1" strokeDasharray="0.07 0.93">
            <animate attributeName="stroke-dashoffset" from="0.07" to="-0.93" dur={dur} repeatCount="indefinite" />
          </path>
          <circle className="ecg__dot" r="3.5">
            <animateMotion dur={dur} repeatCount="indefinite" path={d} />
          </circle>
        </>
      )}
    </svg>
  )
}
