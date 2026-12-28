import Illustration from './Illustration'
import SectionHeading from './SectionHeading'
import { insights } from '../data/content'
import './Insights.css'

export default function Insights() {
  return (
    <section className="section insights" aria-labelledby="insights-title">
      <div className="container">
        <SectionHeading id="insights-title" title={insights.title} subtitle={insights.subtitle} />
        <div className="insights__layout">
          <div className="insights__panel">
            <Illustration
              name="insights-expert"
              width={560}
              height={560}
              alt="We Are Expert illustration"
            />
          </div>
          <ul className="insights__cards">
            {insights.items.map(({ title, text }) => (
              <li className="insight-card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
