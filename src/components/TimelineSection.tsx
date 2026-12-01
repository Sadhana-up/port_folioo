import { SpotlightCard } from './SpotlightCard'
import { StackCardData } from '../data/content'

type TimelineSectionProps = {
  cards: StackCardData[]
  reduced: boolean
}

export function TimelineSection({ cards, reduced }: TimelineSectionProps) {
  const reducedValue = reduced ?? false

  return (
    <section className="section timeline-section">
      <div className="section-inner">
        <div className="timeline-wrapper">
          <div className="timeline-left" style={{ position: 'sticky', top: 0, height: 'fit-content' }}>
            {cards.map((card, _i) => (
              <div
                key={card.title}
                style={{
                  marginBottom: 32,
                  fontSize: 'clamp(3rem, 15vw, 12rem)',
                  fontWeight: 800,
                  lineHeight: 0.92,
                  letterSpacing: '-0.06em',
                  color: 'var(--muted)',
                  opacity: reducedValue ? 1 : 0.08,
                  willChange: 'opacity',
                  transition: 'opacity 0.3s ease',
                }}
              >
                {card.eyebrow}
              </div>
            ))}
          </div>

          <div className="timeline-right">
            {cards.map((card, _i) => (
              <SpotlightCard key={card.title} className="surface-light">
                <div
                  style={{
                    padding: 24,
                    transition: 'transform 0.2s ease, opacity 0.2s ease',
                  }}
                >
                  <h3 style={{ margin: '0 0 16px', fontSize: '1.2rem' }}>
                    {card.title}
                  </h3>
                  <p className="stack-card-sub" style={{ color: 'var(--muted)' }}>
                    {card.subtitle}
                  </p>

                  {card.points?.length ? (
                    <ul
                      style={{ margin: '0 0 24px', padding: 0, listStyle: 'none' }}
                    >
                      {card.points.map((point, pi) => (
                        <li key={pi} style={{ margin: '8px 0' }}>{point}</li>
                      ))}
                    </ul>
                  ) : null}

                  <div
                    style={{
                      display: 'flex',
                      gap: 8,
                      marginTop: 16,
                    }}
                  >
                    {card.points?.length
                      ? card.points
                          .slice(0, 3)
                          .map((tech, ti) => (
                            <span
                              key={ti}
                              style={{
                                padding: '6px 12px',
                                border: '1px solid var(--line-strong)',
                                borderRadius: '999px',
                                background: 'var(--cream)',
                                color: 'var(--body-text)',
                                fontFamily: '"DM Mono", monospace',
                                fontSize: '10.5px',
                                lineHeight: '1.2',
                                textTransform: 'uppercase',
                              }}
                            >
                              {tech}
                            </span>
                          ))
                      : null}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}