import { useRef, type CSSProperties } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { StackCardData } from '../data/content'
import FadeUp from './FadeUp'

type TimelineSectionProps = {
  cards: StackCardData[]
}

function TimelineEntry({
  card,
  index,
  reduced,
}: {
  card: StackCardData
  index: number
  reduced: boolean
}) {
  const entryRef = useRef<HTMLElement>(null)
  const isInView = useInView(entryRef, {
    once: true,
    margin: '-40% 0px -40% 0px',
  })

  const hasPresent = card.range.includes('Present')
  const rangeParts = hasPresent ? card.range.split('Present') : [card.range]

  return (
    <article
      ref={entryRef}
      className={`timeline-entry${isInView || reduced ? ' is-active' : ''}`}
      style={{ '--entry-accent': card.color } as CSSProperties}
    >
      <div className="timeline-date">
        {hasPresent ? (
          <>
            {rangeParts[0]}
            <span className="timeline-present">
              Present
              <span className="timeline-present-dot" aria-hidden="true" />
            </span>
            {rangeParts[1]}
          </>
        ) : (
          card.range
        )}
      </div>

      <FadeUp className="timeline-card" delay={index * 0.1}>
        <span className="timeline-dot" aria-hidden="true" />
        <p className="timeline-card-kicker">{card.label}</p>
        <h3 className="timeline-card-title">{card.title}</h3>
        <p className="timeline-card-sub">{card.subtitle}</p>

        {card.points?.length ? (
          <ul className="timeline-points">
            {card.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : null}
      </FadeUp>
    </article>
  )
}

export function TimelineSection({ cards }: TimelineSectionProps) {
  const reduced = useReducedMotion() ?? false
  const entriesRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: entriesRef,
    offset: ['start 75%', 'end 55%'],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="journey" className="section timeline-section" aria-label="Experience and education">
      <div className="section-inner timeline-inner">
        <div ref={entriesRef} className="timeline-entries">
          {cards.map((card, index) => (
            <TimelineEntry key={card.title} card={card} index={index} reduced={reduced} />
          ))}

          <div
            className="timeline-rail"
            style={{ gridRow: `1 / span ${cards.length}` }}
            aria-hidden="true"
          >
            <motion.div
              className="timeline-rail-fill"
              style={reduced ? undefined : { scaleY: lineScaleY }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
