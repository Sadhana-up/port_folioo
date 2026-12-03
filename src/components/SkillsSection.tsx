import { skillGroups } from '../data/content'
import { SpotlightCard } from './SpotlightCard'
import { Reveal } from './Reveal'

const groupDescriptions: Record<string, string> = {
  Languages: 'Core languages for data pipelines and backend logic.',
  'ML & AI': 'Foundational technologies for data products and AI systems.',
  'LLMs & Agents': 'Frameworks for agentic workflows and orchestration.',
  Tools: 'Web stack, databases, and development environment.',
}

export function SkillsSection() {
  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="section-inner">
        <Reveal delay={0.05}>
          <p className="section-kicker">technical skills</p>
          <h2 className="section-title" id="skills-title">
            Skills &amp; <span className="accent-mint">expertise</span>
          </h2>
          <p className="section-lede">
            The languages, models, and tools I reach for when turning an idea into a working system.
          </p>
        </Reveal>

        <div className="skills-bento">
          <div className="skills-bento-grid">
            {skillGroups.map((group) => (
              <SpotlightCard key={group.label} className="skills-card">
                <div className="skills-card-body">
                  <h3 className="skills-card-title">{group.label}</h3>
                  <p className="skills-card-desc">
                    {groupDescriptions[group.label] ?? ''}
                  </p>
                  <ul className="skill-chips">
                    {group.items.map((item) => (
                      <li key={item} className="skill-chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
