import { IconArrowRight, IconWhatsApp } from './Icons'
import { whatsappHref } from '../data/site'

const stats = [
  { value: 'Polokwane', label: 'Based in Limpopo' },
  { value: '5 Services', label: 'Under one roof' },
  { value: 'Every Brand', label: 'Startup to corporate' },
]

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--one" />
        <div className="hero__glow hero__glow--two" />
      </div>

      <div className="container hero__inner">
        <p className="hero__badge">
          <span className="hero__badge-dot" />
          Brand &amp; PR Management · Polokwane, South Africa
        </p>

        <h1 className="hero__title">
          <span className="hero__title-line">Hustlers</span>
          <span className="hero__title-line hero__title-line--accent">Agency</span>
        </h1>

        <p className="hero__tagline">Creative &amp; Marketing Agency for Every Brand</p>

        <p className="hero__intro">
          We are a youth-driven brand and PR management agency building bold identities, sharp
          content and campaigns that actually move. Big-agency thinking, priced for the hustle.
        </p>

        <div className="hero__actions">
          <a href="#contact" className="btn btn--primary">
            Get a free quote
            <IconArrowRight />
          </a>
          <a
            href={whatsappHref("Hi Hustlers Agency! I'd like to chat about a project.")}
            className="btn btn--ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWhatsApp width="18" height="18" />
            Chat on WhatsApp
          </a>
        </div>

        <dl className="hero__stats">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="hero__stat-value">{stat.value}</dt>
              <dd className="hero__stat-label">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
