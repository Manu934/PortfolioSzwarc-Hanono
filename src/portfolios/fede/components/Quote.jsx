export default function Quote() {
  return (
    <section className="quote">
      <span className="quote__light quote__light--left" />
      <span className="quote__light quote__light--right" />
      <blockquote className="quote__text reveal">
        <p className="display">
          <span className="quote__l1">
            La <span className="accent">obsesión</span>
          </span>
          <span className="quote__l2">
            vence al <span className="quote__outline">talento.</span>
          </span>
        </p>
        <footer className="quote__author">— Fede Hanono, mi frase</footer>
      </blockquote>
    </section>
  )
}
