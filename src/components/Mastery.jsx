import SectionHeading from './SectionHeading'
import TextWithImage from './TextWithImage'
import { mastery } from '../data/content'
import './Mastery.css'

const image = {
  name: 'mastery-arrow',
  width: 508,
  height: 342,
  alt: 'Man pushing a large blue arrow upwards',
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
