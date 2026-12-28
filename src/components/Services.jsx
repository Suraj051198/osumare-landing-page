import {
  RiBarChartFill,
  RiBubbleChartFill,
  RiCursorFill,
  RiFilmFill,
  RiFundsBoxFill,
  RiGitRepositoryFill,
  RiPagesFill,
  RiPsychotherapyFill,
} from 'react-icons/ri'
import Button from './Button'
import SectionHeading from './SectionHeading'
import { services } from '../data/content'
import './Services.css'

const icons = {
  seo: RiBarChartFill,
  ppc: RiCursorFill,
  social: RiBubbleChartFill,
  content: RiGitRepositoryFill,
  web: RiPagesFill,
  data: RiFundsBoxFill,
  funnel: RiPsychotherapyFill,
  video: RiFilmFill,
}

export default function Services() {
  return (
    <section className="section section--grey services" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading id="services-title" title={services.title} subtitle={services.subtitle} />
        <ul className="services__grid">
          {services.items.map(({ icon, title, text }) => {
            const Icon = icons[icon]
            return (
              <li className="service-card" key={title}>
                <span className="service-card__icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            )
          })}
        </ul>
        <div className="services__action">
          <Button href="#contact">Get started</Button>
        </div>
      </div>
    </section>
  )
}
