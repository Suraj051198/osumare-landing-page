import { useState } from 'react'
import { FaArrowLeft, FaArrowRight, FaPlay, FaQuoteRight } from 'react-icons/fa6'
import Illustration from './Illustration'
import SectionHeading from './SectionHeading'
import { testimonials } from '../data/content'
import './Testimonials.css'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const { title, subtitle, items } = testimonials
  const { name, quote, photo, avatar } = items[index]
  const hasOneItem = items.length === 1

  const move = (step) => setIndex((index + step + items.length) % items.length)

  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading id="testimonials-title" title={title} subtitle={subtitle} />
        <figure className="testimonial" aria-live="polite">
          <div className="testimonial__photo">
            <Illustration name={photo} width={600} height={463} alt={`Portrait of ${name}`} />
            <span className="testimonial__play" aria-hidden="true">
              <FaPlay />
            </span>
          </div>
          <div className="testimonial__body">
            <figcaption>
              <Illustration name={avatar} width={80} height={80} alt="" />
              <span>{name}</span>
              <FaQuoteRight className="testimonial__mark" aria-hidden="true" />
            </figcaption>
            <blockquote>{quote}</blockquote>
          </div>
        </figure>
        <div className="testimonials__arrows">
          <button
            type="button"
            aria-label="Previous testimonial"
            disabled={hasOneItem}
            onClick={() => move(-1)}
          >
            <FaArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            disabled={hasOneItem}
            onClick={() => move(1)}
          >
            <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
