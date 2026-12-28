import {
  RiFacebookBoxFill,
  RiInstagramFill,
  RiMailFill,
  RiPhoneFill,
  RiPinterestFill,
  RiTwitterXFill,
  RiWhatsappFill,
  RiYoutubeFill,
} from 'react-icons/ri'
import Illustration from './Illustration'
import { footer } from '../data/content'
import './Footer.css'

const icons = {
  x: RiTwitterXFill,
  facebook: RiFacebookBoxFill,
  youtube: RiYoutubeFill,
  pinterest: RiPinterestFill,
  whatsapp: RiWhatsappFill,
  instagram: RiInstagramFill,
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__card">
          <div className="footer__about">
            <Illustration name="logo" width={128} height={65} alt="Osumare" />
            <p>{footer.text}</p>

            <address>
              <h2 className="footer__address-title">Address</h2>
              <p className="footer__address">{footer.address}</p>

              <h2 className="footer__contacts-title">Contacts</h2>
              <a href={`mailto:${footer.email}`}>
                <RiMailFill aria-hidden="true" />
                {footer.email}
              </a>
              <a href={`tel:${footer.phone.replaceAll(' ', '')}`}>
                <RiPhoneFill aria-hidden="true" />
                {footer.phone}
              </a>
            </address>
          </div>

          <nav aria-labelledby="footer-menu-title">
            <h2 id="footer-menu-title">Menu</h2>
            <ul className="footer__menu">
              {footer.menu.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>Social</h2>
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
        </div>
        <p className="footer__copyright">{footer.copyright}</p>
      </div>
    </footer>
  )
}
