import { useState } from 'react'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa6'
import SectionHeading from './SectionHeading'
import { faq } from '../data/content'
import './Faq.css'

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(2)

  return (
    <section className="section section--grey faq-section" aria-labelledby="faq-title">
      <div className="container">
        <SectionHeading id="faq-title" title={faq.title} subtitle={faq.subtitle} />
        <div className="faq">
          {/* The questions are identical, so the index is the only unique key. */}
          {faq.items.map(({ question, answer }, index) => {
            const isOpen = index === openIndex
            return (
              <div className="faq__item" key={index}>
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    {question}
                    {isOpen ? (
                      <FaChevronUp aria-hidden="true" />
                    ) : (
                      <FaChevronDown aria-hidden="true" />
                    )}
                  </button>
                </h3>
                <div
                  className="faq__answer"
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  hidden={!isOpen}
                >
                  <p>{answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
