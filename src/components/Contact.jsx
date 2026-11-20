import Ball from './Ball.jsx'
import SectionLabel from './SectionLabel.jsx'
import { contact } from '../data.js'

export default function Contact() {
  return (
    <section className="contact" id="contacto">
      <div className="container">
        <SectionLabel num="05">Contacto</SectionLabel>

        <h2 className="display contact__title reveal">
          Nos vemos
          <br />
          en la cancha<span className="accent">.</span>
          <Ball className="contact__ball" />
        </h2>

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
            <span className="contact__kicker">Instagram</span>
            @{contact.instagram} ↗
          </a>
          <a className="contact__link" href={contact.whatsappLink} target="_blank" rel="noreferrer">
            <span className="contact__kicker">WhatsApp</span>
            {contact.whatsapp} ↗
          </a>
        </div>
      </div>
    </section>
  )
}
