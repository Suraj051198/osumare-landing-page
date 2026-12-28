import Button from './Button'
import Illustration from './Illustration'
import './TextWithImage.css'

// Shared two-column layout for the Mastery and PropertyPath sections.
export default function TextWithImage({ image, heading, text }) {
  return (
    <div className="text-with-image">
      <Illustration {...image} />
      <div>
        <h3>{heading}</h3>
        <p>{text}</p>
        <Button href="#contact">Get started</Button>
      </div>
    </div>
  )
}
