import { useEffect, useState } from 'react'
import { navLinks } from '../data.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className={`header${scrolled ? ' header--scrolled' : ''}${open ? ' header--open' : ''}`}>
        <a href="#top" className="header__logo" onClick={close} aria-label="Inicio">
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

        <button className="header__menu" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? 'Cerrar' : 'Menú'}
          <span className="header__burger" />
        </button>
      </header>

      <div className={`menu${open ? ' menu--open' : ''}`} aria-hidden={!open}>
        <nav className="menu__nav">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={close} tabIndex={open ? 0 : -1}>
              <span>{link.num}</span>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}
