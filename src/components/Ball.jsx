// Pelota de pádel dibujada en SVG (se usa en lugar de la "O" y como acento)
export default function Ball({ className = '' }) {
  return (
    <svg className={`ball ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="ballShade" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#f4ff9a" />
          <stop offset="55%" stopColor="#d4f53c" />
          <stop offset="100%" stopColor="#9fbf1a" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#ballShade)" />
      <path d="M14 20 C 40 38, 40 62, 14 80" fill="none" stroke="#fffbe8" strokeWidth="4" strokeLinecap="round" />
      <path d="M86 20 C 60 38, 60 62, 86 80" fill="none" stroke="#fffbe8" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
