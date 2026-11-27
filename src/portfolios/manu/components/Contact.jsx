import Ecg from './Ecg.jsx'
import SectionLabel from './SectionLabel.jsx'
import { contact } from '../data.jsx'

export default function Contact() {
  return (
    <>
      <section className="m-section m-section--dark m-contact" id="contacto">
        <div className="m-container">
          <SectionLabel num="04" tone="mint">Contacto</SectionLabel>
          <h2 className="m-contact__title reveal">Hablemos.</h2>
          <p className="m-subtitle reveal">
            Si sos de una universidad, un profesional de la salud o simplemente querés contarme
            algo, escribime.
          </p>

          <div className="m-contact__grid reveal">
            <a className="m-contact__email" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <a
              className="m-contact__link"
              href={`https://instagram.com/${contact.instagram}`}
              target="_blank"
              rel="noreferrer"
            >
              <span>Instagram</span>@{contact.instagram}
            </a>
            {contact.linkedinUrl ? (
              <a className="m-contact__link" href={contact.linkedinUrl} target="_blank" rel="noreferrer">
                <span>LinkedIn</span>
                {contact.linkedinName}
              </a>
            ) : (
              <div className="m-contact__link">
                <span>LinkedIn</span>
                {contact.linkedinName}
              </div>
            )}
          </div>
        </div>
        <Ecg height={80} beatWidth={300} amp={1.15} from={0.58} className="m-contact__ecg" pulse speed={200} />
      </section>

      <footer className="m-footer">
        <div className="m-container m-footer__inner">
          <span>© 2026 Manu Szwarc</span>
          <span>ORT Argentina · CABA, Argentina</span>
        </div>
      </footer>
    </>
  )
}
