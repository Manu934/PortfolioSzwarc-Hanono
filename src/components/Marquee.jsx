// Cinta de texto que se desplaza en loop
export default function Marquee({ items, className = '' }) {
  const row = items.map((item, i) => (
    <span key={i} className="marquee__item">
      {item}
      <span className="marquee__dot">●</span>
    </span>
  ))

  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee__track">
        <div className="marquee__group">{row}{row}</div>
        <div className="marquee__group">{row}{row}</div>
      </div>
    </div>
  )
}
