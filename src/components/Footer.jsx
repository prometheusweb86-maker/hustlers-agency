import { contact, navLinks, telHref, whatsappHref } from '../data/site'
import { IconInstagram, IconYouTube } from './Icons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <img
              src="/hustlers-agency-logo.png"
              alt="Hustlers Agency"
              className="footer__logo"
              width="393"
              height="138"
              loading="lazy"
            />
            <p className="footer__blurb">
              A youth-driven brand &amp; PR management agency in {contact.location}. World-class
              branding, content and marketing — priced for every brand.
            </p>

            <div className="footer__socials">
              <a
                className="social"
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Hustlers Agency on Instagram, ${contact.instagramHandle}`}
              >
                <IconInstagram />
              </a>
              <a
                className="social"
                href={contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Hustlers Agency on YouTube, ${contact.youtubeHandle}`}
              >
                <IconYouTube />
              </a>
            </div>
          </div>

          <div>
            <h2 className="footer__heading">Explore</h2>
            <ul className="footer__list">
              <li>
                <a href="#top">Home</a>
              </li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">Get in touch</h2>
            <ul className="footer__list">
              <li>
                <a href={whatsappHref('Hi Hustlers Agency!')} target="_blank" rel="noopener noreferrer">
                  WhatsApp {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={telHref}>Call {contact.phoneDisplay}</a>
              </li>
              <li>
                <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                  Instagram {contact.instagramHandle}
                </a>
              </li>
              <li>
                <a href={contact.youtubeUrl} target="_blank" rel="noopener noreferrer">
                  YouTube {contact.youtubeHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {year} Hustlers Agency. All rights reserved.</p>
          <p className="footer__credit">
            Website by{' '}
            <a href="https://www.prometheusdigital.co.za" target="_blank" rel="noopener noreferrer">
              Prometheus Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
