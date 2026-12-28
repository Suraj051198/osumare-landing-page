import SectionHeading from './SectionHeading'
import TextWithImage from './TextWithImage'
import { mastery } from '../data/content'
import './Mastery.css'

const image = {
  name: 'mastery-arrow',
  width: 505,
  height: 480,
  alt: 'Rising arrow showing real estate growth',
}

export default function Mastery() {
  return (
    <section className="section mastery" id="about" aria-labelledby="mastery-title">
      <div className="container">
        <SectionHeading id="mastery-title" title={mastery.title} />
        <TextWithImage image={image} heading={mastery.heading} text={mastery.text} />
      </div>
    </section>
  )
}
