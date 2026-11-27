// Pelota de pádel dibujada en SVG (se usa en lugar de la "O" y como acento).
// "spin" hace girar sólo las costuras, muy lento, para que parezca que rueda.
export default function Ball({ className = '', spin = false }) {
  return (
    <svg className={`ball ${spin ? 'ball--spin' : ''} ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="ballShade" cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#f6ff9c" />
          <stop offset="45%" stopColor="#dcf53f" />
          <stop offset="85%" stopColor="#b5d321" />
          <stop offset="100%" stopColor="#8da514" />
        </radialGradient>
        <clipPath id="ballClip">
          <circle cx="50" cy="50" r="48" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#ballShade)" />
      <g clipPath="url(#ballClip)">
        <g className="ball__seams">
          <path d="M10 14 C 36 34, 36 66, 10 86" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M90 14 C 64 34, 64 66, 90 86" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  )
}
