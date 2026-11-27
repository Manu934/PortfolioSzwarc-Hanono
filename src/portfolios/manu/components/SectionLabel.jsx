export default function SectionLabel({ num, children, tone = 'blue' }) {
  return (
    <div className={`m-label m-label--${tone} reveal`}>
      <span className="m-label__num">{num}</span>
      <span className="m-label__text">{children}</span>
    </div>
  )
}
