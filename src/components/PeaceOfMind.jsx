import Button from './Button'
import SectionHeading from './SectionHeading'
import { peaceOfMind } from '../data/content'
import './PeaceOfMind.css'

export default function PeaceOfMind() {
  return (
    <section className="section section--glow peace" aria-labelledby="peace-title">
      <div className="container">
        <SectionHeading id="peace-title" title={peaceOfMind.title} subtitle={peaceOfMind.text} />
        <Button href="#contact">Get started</Button>
      </div>
    </section>
  )
}
