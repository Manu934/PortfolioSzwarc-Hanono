import { useEffect, useState } from 'react'
import { navLinks } from '../data.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`m-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="m-container m-header__inner">
        <a href="#top" className="m-header__brand" onClick={close}>
          <span className="m-header__logo">MS</span>
          Manu Szwarc
        </a>

        <nav className="m-header__nav" aria-label="Principal">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={close}>
              {l.label}
            </a>
          ))}
          <a href="#contacto" className="m-btn m-btn--white m-header__cta" onClick={close}>
            Contactar
          </a>
        </nav>

        <button
          className="m-header__menu"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Menú"
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
