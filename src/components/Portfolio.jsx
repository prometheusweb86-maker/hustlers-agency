import { useCallback, useEffect, useState } from 'react'
import { Reveal } from '../hooks/useReveal'
import { portfolio } from '../data/site'
import { IconClose, IconInfo } from './Icons'

export default function Portfolio() {
  const [openIndex, setOpenIndex] = useState(null)
  const item = openIndex === null ? null : portfolio[openIndex]

  const close = useCallback(() => setOpenIndex(null), [])

  // Close on Escape and stop the page behind the lightbox from scrolling.
  useEffect(() => {
    if (item === null) return

    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [item, close])

  return (
    <section className="section section--alt" id="work">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">
            The kind of work <span className="accent">we live for.</span>
          </h2>
          <p className="section-lead">
            Brand builds, content shoots, social campaigns and event coverage. Tap any tile to take a
            closer look.
          </p>
        </Reveal>

        <div className="work__grid">
          {portfolio.map((work, i) => (
            <Reveal
              as="button"
              type="button"
              className="work__item"
              key={work.src}
              delay={(i % 3) * 80}
              onClick={() => setOpenIndex(i)}
              aria-label={`View ${work.title}`}
            >
              <img
                src={work.src}
                alt={work.title}
                className="work__img"
                loading="lazy"
                width="900"
                height="1100"
              />
              <span className="work__overlay">
                <span className="work__category">{work.category}</span>
                <span className="work__title">{work.title}</span>
              </span>
            </Reveal>
          ))}
        </div>

        <Reveal className="work__note">
          <IconInfo />
          <span>
            These are placeholder visuals showing the range we cover. Real client campaigns drop here
            as they are released — follow us on Instagram to see them first.
          </span>
        </Reveal>
      </div>

      {item && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={close}
        >
          <button type="button" className="lightbox__close" onClick={close} aria-label="Close">
            <IconClose />
          </button>
          {/* Stop clicks on the image itself from closing the dialog. */}
          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <img src={item.src} alt={item.title} className="lightbox__img" />
            <figcaption className="lightbox__caption">
              <strong>{item.title}</strong>
              {item.category}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
