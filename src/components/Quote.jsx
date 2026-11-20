export default function Quote() {
  return (
    <section className="quote">
      <div className="quote__glow" />
      <blockquote className="quote__text reveal">
        <p className="display">
          La <span className="accent">obsesión</span>
          <br />
          vence al <span className="quote__ghost" data-text="talento.">talento.</span>
        </p>
        <footer className="quote__author">— Fede Hanono, mi frase</footer>
      </blockquote>
    </section>
  )
}
