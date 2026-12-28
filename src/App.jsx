import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Mastery from './components/Mastery'
import Services from './components/Services'
import Insights from './components/Insights'
import PropertyPath from './components/PropertyPath'
import FeatureGrid from './components/FeatureGrid'
import PeaceOfMind from './components/PeaceOfMind'
import Testimonials from './components/Testimonials'
import Faq from './components/Faq'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import { conversionFeatures, expertiseFeatures } from './data/content'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Mastery />
        <Services />
        <Insights />
        <PropertyPath />
        <FeatureGrid id="conversions" {...conversionFeatures} />
        <FeatureGrid id="work" {...expertiseFeatures} />
        <PeaceOfMind />
        <Testimonials />
        <Faq />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
