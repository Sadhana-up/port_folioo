import { skillGroups } from '../data/content'
import { SpotlightCard } from './SpotlightCard'
import { Reveal, RevealGroup } from './Reveal'

export function SkillsSection() {
  // Determine which group is largest by number of items
  const largestGroup = skillGroups.reduce(
    (largest, current) => (current.items.length > largest.items.length ? current : largest),
    skillGroups[0],
  )

  // Build a map of all skill names for the marquee
  const allSkills = skillGroups.flatMap((group) => group.items)

  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="section-inner">
        <RevealGroup>
          <Reveal delay={0.1}>
            <p className="section-kicker">technical skills</p>
            <h2 className="section-title" id="skills-title">
              Skills & <span className="accent-mint">expertise</span>
            </h2>
            <p className="section-lede">
              The languages, models, and tools I reach for when turning an idea into a working system.
            </p>
          </Reveal>

          <div className="skills-bento" style={{ marginTop: 48 }}>
            <div className="skills-bento-grid">
              {skillGroups.map((group, groupIndex) => {
                // Determine card size: first group is large, then alternate medium/wide
                const isLargest = group === largestGroup
                const sizeClasses = isLargest
                  ? 'skills-card--large skills-card'
                  : groupIndex % 2 === 0
                  ? 'skills-card--medium skills-card'
                  : 'skills-card--wide skills-card'

                // Derive a supporting line from the group label/items
                const supportingLine = isLargest
                  ? 'Foundational technologies for data products and AI systems'
                  : ''

                return (
                  <SpotlightCard
                    key={group.label}
                    className={sizeClasses}
                  >
                    <div
                      style={{
                        padding: isLargest ? 32 : 24,
                        position: 'relative',
                      }}
                    >
                      <h3
                        style={{
                          margin: '0 0 12px',
                          fontSize: isLargest ? '1.5rem' : '1.1rem',
                          fontWeight: 600,
                          letterSpacing: '-0.02em',
                        }}
                      >
                        {group.label}
                      </h3>

                      {supportingLine && (
                        <p
                          style={{
                            margin: '0 0 16px',
                            fontSize: '0.875rem',
                            lineHeight: 1.5,
                            color: 'var(--muted)',
                          }}
                        >
                          {supportingLine}
                        </p>
                      )}

                      {isLargest && (
                        <svg
                          className="constellation"
                          viewBox="0 0 200 200"
                          style={{
                            position: 'absolute',
                            inset: 0,
                            pointerEvents: 'none',
                            zIndex: 0,
                          }}
                        >
                          <path
                            className="constellation-line"
                            d="M 50 50 L 100 100"
                            stroke="var(--muted)"
                            strokeWidth={1}
                            fill="none"
                          />
                          <path
                            className="constellation-line"
                            d="M 50 150 L 150 50"
                            stroke="var(--muted)"
                            strokeWidth={1}
                            fill="none"
                          />
                          <circle
                            className="constellation-node"
                            cx={50}
                            cy={50}
                            r={4}
                            fill="var(--muted)"
                          />
                          <circle
                            className="constellation-node"
                            cx={100}
                            cy={100}
                            r={4}
                            fill="var(--muted)"
                          />
                          <circle
                            className="constellation-node"
                            cx={50}
                            cy={150}
                            r={4}
                            fill="var(--muted)"
                          />
                          <circle
                            className="constellation-node"
                            cx={150}
                            cy={50}
                            r={4}
                            fill="var(--muted)"
                          />
                        </svg>
                      )}

                      <ul
                        className="skill-chips"
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: 8,
                          margin: 0,
                          padding: 0,
                          listStyle: 'none',
                        }}
                      >
                        {group.items.map((item, _itemIndex) => (
                          <li
                            key={item}
                            style={{
                              padding: '6px 12px',
                              border: '1px solid var(--line-strong)',
                              borderRadius: '999px',
                              background: 'var(--cream)',
                              color: 'var(--body-text)',
                              fontFamily: '"DM Mono", monospace',
                              fontSize: '0.875rem',
                              lineHeight: 1.2,
                              textTransform: 'uppercase',
                              transition: 'transform 0.15s ease, background 0.15s ease, color 0.15s ease',
                            }}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightCard>
                )
              })}
            </div>
          </div>

          {/* Marquee below the grid */}
          <div
            className="skills-marquee"
            style={{ marginTop: 48, overflow: 'hidden' }}
          >
            <div
              className="skills-marquee-track"
              style={{
                display: 'flex',
                gap: 12,
                padding: '0 24px',
                animation: `marquee 30s linear infinite`,
              }}
            >
              {allSkills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '999px',
                    background: 'color-mix(in srgb, var(--cream), var(--muted))',
                    color: 'var(--muted)',
                    fontFamily: '"DM Mono", monospace',
                    fontSize: '0.75rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    flexShrink: 0,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </RevealGroup>
      </div>
    </section>
  )
}