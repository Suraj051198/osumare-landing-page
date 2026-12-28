import {
  RiFileSearchFill,
  RiFlashlightFill,
  RiShieldCheckFill,
  RiSparkling2Fill,
} from 'react-icons/ri'
import Illustration from './Illustration'
import SectionHeading from './SectionHeading'
import { insights } from '../data/content'
import './Insights.css'

const icons = {
  trends: RiSparkling2Fill,
  persona: RiFlashlightFill,
  competitor: RiShieldCheckFill,
  visual: RiFileSearchFill,
}

export default function Insights() {
  return (
    <section className="section insights" aria-labelledby="insights-title">
      <div className="container">
        <SectionHeading id="insights-title" title={insights.title} subtitle={insights.subtitle} />
        <div className="insights__layout">
          <div className="insights__panel">
            <Illustration
              name="insights-expert"
              width={663}
              height={572}
              alt="Presenter pointing at a board that says We Are Expert"
            />
          </div>
          <ul className="insights__cards">
            {insights.items.map(({ icon, title, text }) => {
              const Icon = icons[icon]
              return (
                <li className="insight-card" key={title}>
                  <span className="insight-card__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
