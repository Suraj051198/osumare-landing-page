import './SectionHeading.css'

export default function SectionHeading({ id, title, subtitle, extraBold = false }) {
  return (
    <div className="section-heading">
      <h2 id={id} className={extraBold ? 'section-heading__title--extra-bold' : undefined}>
        {title}
      </h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}
