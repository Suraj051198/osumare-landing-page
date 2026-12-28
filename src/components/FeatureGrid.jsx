import Illustration from './Illustration'
import SectionHeading from './SectionHeading'
import './FeatureGrid.css'

export default function FeatureGrid({ id, title, items }) {
  const titleId = `${id}-title`

  return (
    <section className="section" id={id} aria-labelledby={titleId}>
      <div className="container">
        <SectionHeading id={titleId} title={title} />
        <ul className="feature-grid">
          {items.map((item) => (
            <li className="feature" key={item.title}>
              <div className="feature__circle">
                <Illustration name={item.image} width={96} height={96} alt="" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
