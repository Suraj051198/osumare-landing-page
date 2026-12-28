import SectionHeading from './SectionHeading'
import TextWithImage from './TextWithImage'
import { propertyPath } from '../data/content'
import './PropertyPath.css'

const image = {
  name: 'property-path-house',
  width: 505,
  height: 390,
  alt: 'House under a magnifying glass',
}

export default function PropertyPath() {
  return (
    <section className="section property-path">
      <div className="container">
        <SectionHeading
          title={propertyPath.title}
          subtitle={propertyPath.subtitle}
        />
        <TextWithImage image={image} heading={propertyPath.heading} text={propertyPath.text} />
      </div>
    </section>
  )
}
