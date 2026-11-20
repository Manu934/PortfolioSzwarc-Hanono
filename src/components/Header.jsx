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

  const close = () => setOpen(false)

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''} ${open ? 'header--open' : ''}`}>
      <div className="header__inner">
        <a href="#top" className="header__brand" onClick={close}>
          <span className="header__logo">FH<span className="accent">.</span></span>
          <span className="header__tag">Portfolio de pádel</span>
        </a>

        <nav className="header__nav" aria-label="Principal">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={close}>
              <span className="header__num">{link.num}</span> {link.label}
            </a>
          ))}
        </nav>

        <div className="header__right">
          <button className="header__menu" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            Menú <span className="header__burger" />
          </button>
          <span className="header__vol">Vol. 01 — 2026</span>
        </div>
      </div>
    </header>
  )
}
