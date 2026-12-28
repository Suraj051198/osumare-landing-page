import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6'
import Illustration from './Illustration'
import { footer } from '../data/content'
import './Footer.css'

const icons = {
  x: FaXTwitter,
  facebook: FaFacebookF,
  youtube: FaYoutube,
  pinterest: FaPinterestP,
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__card">
          <div className="footer__about">
            <Illustration name="logo" width={180} height={52} alt="Osumare" />
            <p>{footer.text}</p>
          </div>

          <address className="footer__contact">
            <p>{footer.address}</p>
            <a href={`mailto:${footer.email}`}>{footer.email}</a>
            <a href={`tel:${footer.phone.replaceAll(' ', '')}`}>{footer.phone}</a>
          </address>

          <nav aria-label="Footer">
            <ul className="footer__menu">
              {footer.menu.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="footer__social">
            {footer.social.map(({ icon, label, href }) => {
              const Icon = icons[icon]
              return (
                <li key={icon}>
                  <a href={href} aria-label={label} target="_blank" rel="noreferrer">
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
        <p className="footer__copyright">{footer.copyright}</p>
      </div>
    </footer>
  )
}
