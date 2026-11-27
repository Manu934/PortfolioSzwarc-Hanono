import Ball from './Ball.jsx'
import { contact } from '../data.js'

export default function Contact() {
  return (
    <section className="contact" id="contacto">
      <span className="contact__light" aria-hidden="true" />
      <div className="container">
        <p className="contact__label">05 — Contacto</p>

        <div className="contact__head">
          <h2 className="display contact__title reveal">
            Nos vemos
            <br />
            en la cancha.
          </h2>
          <span className="contact__roll" aria-hidden="true">
            <Ball className="contact__ball" />
          </span>
        </div>

        <p className="contact__lead reveal">Si sos de un club y te interesa mi juego, escribime.</p>

        <div className="contact__grid reveal">
          <a className="contact__email" href={`mailto:${contact.email}`}>
            <span className="contact__kicker">Para clubes · Escribime</span>
            {contact.email}
          </a>
          <a
            className="contact__link"
            href={`https://instagram.com/${contact.instagram}`}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact__kicker">Instagram</span>@{contact.instagram} ↗
          </a>
          <a className="contact__link" href={contact.whatsappLink} target="_blank" rel="noreferrer">
            <span className="contact__kicker">WhatsApp</span>
            {contact.whatsapp} ↗
          </a>
        </div>

        <footer className="footer">
          <span>© 2026 Fede Hanono</span>
          <span>Argentina</span>
          <a href="#top">Volver arriba ↑</a>
        </footer>
      </div>
    </section>
  )
}
