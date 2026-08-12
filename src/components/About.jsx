import { Reveal } from '../hooks/useReveal'
import { clientTypes } from '../data/site'

const pillars = [
  {
    title: 'Who we are',
    body: 'A young, hungry team of designers, shooters and marketers out of Polokwane — built by hustlers, for hustlers. We move fast, we answer our phones, and we treat a one-person startup with the same care as a corporate account.',
  },
  {
    title: 'Our vision',
    body: 'A South Africa where a great idea is never held back by a weak brand. We want every township shop, studio and startup to look and sound as sharp as the businesses they compete with.',
  },
  {
    title: 'Our mission',
    body: 'To give every brand affordable access to world-class branding, content production and digital marketing — no bloated retainers, no jargon, just work that earns attention.',
  },
]

export default function About() {
  return (
    <section className="section section--alt" id="about">
      <div className="container">
        <div className="about__grid">
          <div>
            <Reveal>
              <p className="eyebrow">About the agency</p>
              <h2 className="section-title">
                Built by the youth, <span className="accent">for every brand.</span>
              </h2>
            </Reveal>

            <div className="pillars">
              {pillars.map((pillar, i) => (
                <Reveal className="pillar" key={pillar.title} delay={i * 90}>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="about__media" delay={120}>
            <img
              src="/images/about-team.jpg"
              alt="A young creative team collaborating around laptops"
              className="about__image"
              loading="lazy"
              width="1100"
              height="900"
            />
            <div className="about__badge">
              <p className="about__badge-value">Polokwane</p>
              <p className="about__badge-label">Working nationwide</p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <p className="chips__intro">We work with</p>
          <div className="chips">
            {clientTypes.map((type) => (
              <span className="chip" key={type}>
                {type}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
