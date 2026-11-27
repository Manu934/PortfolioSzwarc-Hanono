import { lazy, Suspense, useEffect } from 'react'
import './switcher.css'

// Cada portfolio se carga por separado (con su propio CSS), así nunca están los dos a la vez.
// Se elige con ?p=fede o ?p=manu en la URL.
const PORTFOLIOS = {
  fede: {
    name: 'Fede Hanono',
    tag: 'Pádel · Revés · 17 años',
    title: 'Fede Hanono — Portfolio de pádel',
    image: 'fede-hero.jpg',
    App: lazy(() => import('./portfolios/fede/FedeApp.jsx')),
  },
  manu: {
    name: 'Manu Szwarc',
    tag: 'Medicina · ORT · Promoción 2026',
    title: 'Manu Szwarc — Portfolio',
    image: 'manu-hero.jpg',
    App: lazy(() => import('./portfolios/manu/ManuApp.jsx')),
  },
}

const linkTo = (key) => `?p=${key}`

function Selector() {
  return (
    <div className="pf-select">
      <p className="pf-select__title">Elegí un portfolio</p>
      <div className="pf-select__grid">
        {Object.entries(PORTFOLIOS).map(([key, p]) => (
          <a key={key} href={linkTo(key)} className={`pf-select__card pf-select__card--${key}`}>
            <span
              className="pf-select__photo"
              style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/${p.image})` }}
            />
            <span className="pf-select__info">
              <span className="pf-select__name">{p.name}</span>
              <span className="pf-select__tag">{p.tag}</span>
              <span className="pf-select__go">Ver portfolio →</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}

function Switcher({ current }) {
  const others = Object.entries(PORTFOLIOS).filter(([key]) => key !== current)
  return (
    <nav className="pf-switch" aria-label="Cambiar de portfolio">
      <a href="./" className="pf-switch__home" title="Elegir portfolio">
        ⇄
      </a>
      {others.map(([key, p]) => (
        <a key={key} href={linkTo(key)} className="pf-switch__link">
          Ver a {p.name.split(' ')[0]}
        </a>
      ))}
    </nav>
  )
}

export default function App() {
  const key = new URLSearchParams(window.location.search).get('p')
  const current = PORTFOLIOS[key]

  useEffect(() => {
    document.title = current ? current.title : 'Portfolios — Fede Hanono · Manu Szwarc'
  }, [current])

  if (!current) return <Selector />

  const { App: Portfolio } = current
  return (
    <>
      <Suspense fallback={null}>
        <Portfolio />
      </Suspense>
      <Switcher current={key} />
    </>
  )
}
