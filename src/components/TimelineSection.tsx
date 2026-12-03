import type { CSSProperties } from 'react'
import type { StackCardData } from '../data/content'

type TimelineSectionProps = {
  cards: StackCardData[]
}

export function TimelineSection({ cards }: TimelineSectionProps) {
  return (
    <section id="journey" className="section timeline-section" aria-label="Experience and education">
      <div className="section-inner timeline-inner">
        <div className="timeline-entries">
          {cards.map((card) => (
            <article
              className="timeline-entry"
              key={card.title}
              style={{ '--entry-accent': card.color } as CSSProperties}
            >
              <div className="timeline-date">{card.range}</div>

              <div className="timeline-card">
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
