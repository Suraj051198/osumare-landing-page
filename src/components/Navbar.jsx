import Button from './Button'
import Illustration from './Illustration'
import './Navbar.css'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a className="navbar__logo" href="#home" aria-label="Osumare home">
          <Illustration name="logo" width={128} height={65} alt="" eager />
        </a>
        <Button href="#contact" size="outline">
          Contact us
        </Button>
      </div>
    </header>
  )
}
