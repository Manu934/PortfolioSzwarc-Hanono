import { useEffect, useState } from 'react'
import { navLinks } from '../data.js'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <a href="#top" className="header__logo" aria-label="Inicio">
        FH<span className="header__dot" />
      </a>

      <nav className="header__nav" aria-label="Principal">
        {navLinks.map((link) => (
          <a key={link.id} href={`#${link.id}`}>
            <span>{link.num}</span>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
