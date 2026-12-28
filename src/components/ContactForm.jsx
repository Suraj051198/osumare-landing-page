import { useState } from 'react'
import Button from './Button'
import SectionHeading from './SectionHeading'
import { contact } from '../data/content'
import './ContactForm.css'

const emptyForm = { name: '', phone: '', email: '', message: '' }

const fields = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'Enter your name', autoComplete: 'name' },
  { name: 'phone', label: 'Phone', type: 'tel', placeholder: 'Enter your Number', autoComplete: 'tel' },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'Enter your Total No of Vehicles:',
    autoComplete: 'email',
  },
  { name: 'message', label: 'Message', placeholder: 'Enter your Message.' },
]

function validate(values) {
  const errors = {}
  const digits = values.phone.replace(/[^0-9]/g, '')

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.'
  } else if (!/^[+]?[0-9 ()-]+$/.test(values.phone.trim()) || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a valid phone number with 10 to 15 digits.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^ @]+@[^ @]+[.][^ @.]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address, such as name@example.com.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.'
  }

  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
    setErrors({ ...errors, [name]: undefined })
    setIsSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validate(values)
    const firstInvalid = fields.find((field) => newErrors[field.name])

    setErrors(newErrors)
    setIsSubmitted(!firstInvalid)

    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid.name].focus()
    } else {
      setValues(emptyForm)
    }
  }

  return (
    <section className="section section--glow contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          title={contact.title}
          subtitle={contact.subtitle}
          extraBold
        />
        <form className="contact__form" onSubmit={handleSubmit} noValidate>
          <div className="contact__fields">
            {fields.map(({ name, label, ...inputProps }) => {
              const Field = name === 'message' ? 'textarea' : 'input'
              const error = errors[name]
              return (
                <div className={`field field--${name}`} key={name}>
                  <label htmlFor={`contact-${name}`}>{label}</label>
                  <Field
                    {...inputProps}
                    id={`contact-${name}`}
                    name={name}
                    value={values[name]}
                    onChange={handleChange}
                    required
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `contact-${name}-error` : undefined}
                  />
                  {error && (
                    <p className="field__error" id={`contact-${name}-error`}>
                      {error}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
          <Button size="large">Get started</Button>
          <p className="contact__status" role="status">
            {isSubmitted && contact.success}
          </p>
        </form>
      </div>
    </section>
  )
}
