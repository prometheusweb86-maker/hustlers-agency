import { useState } from 'react'
import { Reveal } from '../hooks/useReveal'
import { contact, serviceOptions, telHref, whatsappHref } from '../data/site'
import { IconCheck, IconLock, IconMail, IconPhone, IconPin, IconWhatsApp } from './Icons'

const EMPTY = { name: '', email: '', phone: '', service: '', message: '' }

// Deliberately permissive: catches typos without rejecting valid addresses.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

function validate(values) {
  const errors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "That email doesn't look right."
  }

  // Accept 0XX, +27XX and spaced formats by counting digits only.
  const digits = values.phone.replace(/\D/g, '')
  if (!digits) {
    errors.phone = 'Please enter a contact number.'
  } else if (digits.length < 9 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number.'
  }

  if (!values.service) {
    errors.service = 'Please choose a service.'
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Tell us a little more (at least 10 characters).'
  }

  return errors
}

function buildWhatsAppMessage(values) {
  return [
    'Hi Hustlers Agency! 👋',
    '',
    '*New enquiry from your website*',
    `*Name:* ${values.name.trim()}`,
    `*Email:* ${values.email.trim()}`,
    `*Phone:* ${values.phone.trim()}`,
    `*Service:* ${values.service}`,
    '',
    '*Message:*',
    values.message.trim(),
  ].join('\n')
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [sentLink, setSentLink] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))

    // Once a field has been flagged, re-validate as the visitor types.
    if (touched[name]) {
      setErrors(validate({ ...values, [name]: value }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors(validate(values))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setTouched({ name: true, email: true, phone: true, service: true, message: true })

    if (Object.keys(found).length > 0) {
      // Move focus to the first problem so the visitor knows what to fix.
      const first = document.querySelector('.field--invalid .field__control')
      if (first) first.focus({ preventScroll: false })
      return
    }

    const href = whatsappHref(buildWhatsAppMessage(values))
    setSentLink(href)

    // Some mobile browsers block window.open; fall back to a same-tab redirect.
    const win = window.open(href, '_blank', 'noopener,noreferrer')
    if (!win) window.location.href = href

    setValues(EMPTY)
    setTouched({})
    setErrors({})
  }

  const fieldClass = (name) => `field ${errors[name] && touched[name] ? 'field--invalid' : ''}`
  const errorFor = (name) =>
    errors[name] && touched[name] ? (
      <span className="field__error" id={`${name}-error`}>
        {errors[name]}
      </span>
    ) : null
  const aria = (name) => ({
    'aria-invalid': Boolean(errors[name] && touched[name]),
    'aria-describedby': errors[name] && touched[name] ? `${name}-error` : undefined,
  })

  return (
    <section className="section" id="contact">
      <div className="container contact__grid">
        <Reveal className="contact__aside">
          <p className="eyebrow">Let's talk</p>
          <h2 className="section-title">
            Tell us about your brand — <span className="accent">we'll do the rest.</span>
          </h2>
          <p className="section-lead">
            Fill in the form and it lands straight in our WhatsApp, or reach us directly. We reply
            fast during business hours.
          </p>

          <div className="contact__methods">
            <a
              className="contact-method"
              href={whatsappHref('Hi Hustlers Agency! I found you on your website.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-method__icon">
                <IconWhatsApp width="20" height="20" />
              </span>
              <span>
                <span className="contact-method__label">WhatsApp</span>
                <span className="contact-method__value">{contact.phoneDisplay}</span>
              </span>
            </a>

            <a className="contact-method" href={telHref}>
              <span className="contact-method__icon">
                <IconPhone width="20" height="20" />
              </span>
              <span>
                <span className="contact-method__label">Call us</span>
                <span className="contact-method__value">{contact.phoneDisplay}</span>
              </span>
            </a>

            <a
              className="contact-method"
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-method__icon">
                <IconMail width="20" height="20" />
              </span>
              <span>
                <span className="contact-method__label">DM us</span>
                <span className="contact-method__value">{contact.instagramHandle}</span>
              </span>
            </a>

            <div className="contact-method">
              <span className="contact-method__icon">
                <IconPin width="20" height="20" />
              </span>
              <span>
                <span className="contact-method__label">Based in</span>
                <span className="contact-method__value">{contact.location}</span>
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form className="form" onSubmit={handleSubmit} noValidate>
            {sentLink && (
              <div className="form__success" role="status">
                <IconCheck />
                <span>
                  Your enquiry is ready in WhatsApp — just hit send. If nothing opened,{' '}
                  <a href={sentLink} target="_blank" rel="noopener noreferrer">
                    tap here to open the chat
                  </a>
                  .
                </span>
              </div>
            )}

            <div className="form__row">
              <div className={fieldClass('name')}>
                <label className="field__label" htmlFor="name">
                  Your name <span className="field__required">*</span>
                </label>
                <input
                  className="field__control"
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Thabo Mokoena"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  {...aria('name')}
                />
                {errorFor('name')}
              </div>

              <div className={fieldClass('phone')}>
                <label className="field__label" htmlFor="phone">
                  Phone <span className="field__required">*</span>
                </label>
                <input
                  className="field__control"
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="067 123 4567"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  {...aria('phone')}
                />
                {errorFor('phone')}
              </div>
            </div>

            <div className={fieldClass('email')}>
              <label className="field__label" htmlFor="email">
                Email <span className="field__required">*</span>
              </label>
              <input
                className="field__control"
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@yourbrand.co.za"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                {...aria('email')}
              />
              {errorFor('email')}
            </div>

            <div className={fieldClass('service')}>
              <label className="field__label" htmlFor="service">
                Service you're interested in <span className="field__required">*</span>
              </label>
              <select
                className="field__control"
                id="service"
                name="service"
                value={values.service}
                onChange={handleChange}
                onBlur={handleBlur}
                {...aria('service')}
              >
                <option value="">Choose a service…</option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errorFor('service')}
            </div>

            <div className={fieldClass('message')}>
              <label className="field__label" htmlFor="message">
                Tell us about your brand <span className="field__required">*</span>
              </label>
              <textarea
                className="field__control"
                id="message"
                name="message"
                rows="5"
                placeholder="What are you building, and what do you need from us?"
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                {...aria('message')}
              />
              {errorFor('message')}
            </div>

            <button type="submit" className="btn btn--primary btn--block">
              <IconWhatsApp width="18" height="18" />
              Send via WhatsApp
            </button>

            <p className="form__footnote">
              <IconLock />
              Opens WhatsApp with your message ready — nothing is stored on this site.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
