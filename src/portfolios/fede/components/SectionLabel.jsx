export default function SectionLabel({ num, children }) {
  return (
    <div className="section-label reveal">
      <span className="section-label__dot" />
      <span className="section-label__num">{num}</span>
      <span className="section-label__line" />
      <span className="section-label__text">{children}</span>
    </div>
  )
}
