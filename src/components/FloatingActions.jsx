import { contact, telHref, whatsappHref } from '../data/site'
import { IconPhone, IconWhatsApp } from './Icons'

/** Always-visible WhatsApp and Call shortcuts. */
export default function FloatingActions() {
  return (
    <div className="fab-stack">
      <a
        className="fab fab--whatsapp"
        href={whatsappHref('Hi Hustlers Agency! I would like to know more about your services.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Hustlers Agency on WhatsApp at ${contact.phoneDisplay}`}
      >
        <IconWhatsApp width="27" height="27" />
        <span className="fab__label" aria-hidden="true">
          Chat on WhatsApp
        </span>
      </a>

      <a
        className="fab fab--call"
        href={telHref}
        aria-label={`Call Hustlers Agency on ${contact.phoneDisplay}`}
      >
        <IconPhone width="23" height="23" />
        <span className="fab__label" aria-hidden="true">
          Call {contact.phoneDisplay}
        </span>
      </a>
    </div>
  )
}
