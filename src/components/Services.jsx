import { Reveal } from '../hooks/useReveal'
import { services } from '../data/site'
import { serviceIcons, IconArrowRight } from './Icons'

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="services__head">
          <Reveal>
            <p className="eyebrow">What we do</p>
            <h2 className="section-title">
              Everything your brand needs, <span className="accent">under one roof.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <a href="#contact" className="btn btn--ghost">
              Request a quote
              <IconArrowRight />
            </a>
          </Reveal>
        </div>

        <div className="services__grid">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.id]
            return (
              <Reveal className="service" key={service.id} as="article" delay={i * 80}>
                <span className="service__index">{String(i + 1).padStart(2, '0')}</span>
                <span className="service__icon">{Icon ? <Icon /> : null}</span>
                <h3 className="service__title">{service.title}</h3>
                <p className="service__blurb">{service.blurb}</p>
                <ul className="service__points">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
