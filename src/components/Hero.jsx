import Button from './Button'
import Illustration from './Illustration'
import { hero } from '../data/content'
import './Hero.css'

export default function Hero() {
  const { before, highlight, after, secondLine } = hero.title

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <Illustration
        className="hero__background"
        name="hero-background"
        width={1435}
        height={1024}
        alt=""
        eager
      />
      <div className="container hero__content">
        <h1 id="hero-title">
          {before}
          <strong>{highlight}</strong>
          {after}
          <span>{secondLine}</span>
        </h1>
        <p>{hero.text}</p>
        <Button href="#contact" size="large">
          Get started
        </Button>
        <Illustration
          className="hero__image"
          name="hero-house"
          width={797}
          height={539}
          alt="House with a signboard that says We Need Marketing"
          eager
        />
      </div>
    </section>
  )
}
