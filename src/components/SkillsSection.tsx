import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { skillGroups, type SkillGroup } from '../data/content'
import { ScrambleText } from '../hooks/useTextMotion'
import FadeUp from './FadeUp'
import WordReveal from './WordReveal'
import { Reveal } from './Reveal'

const groupDescriptions: Record<string, string> = {
  Languages: 'Core languages for data pipelines and backend logic.',
  'ML & AI': 'Foundational technologies for data products and AI systems.',
  'LLMs & Agents': 'Frameworks for agentic workflows and orchestration.',
  Tools: 'Web stack, databases, and development environment.',
}

function CategoryIcon({ label }: { label: string }) {
  const props = {
    className: 'skills-card-icon',
    viewBox: '0 0 24 24',
    width: 18,
    height: 18,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  switch (label) {
    case 'Languages':
      return (
        <svg {...props}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
    case 'ML & AI':
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 9h2M2 15h2M20 9h2M20 15h2" />
        </svg>
      )
    case 'LLMs & Agents':
      return (
        <svg {...props}>
          <path d="M12 8V4H8" />
          <rect width="16" height="12" x="4" y="8" rx="2" />
          <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
        </svg>
      )
    default:
      return (
        <svg {...props}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      )
  }
}

function SkillCategoryCard({
  group,
  reduced,
}: {
  group: SkillGroup
  reduced: boolean
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, amount: 'some' })
  const [fallbackVisible, setFallbackVisible] = useState(reduced)

  useEffect(() => {
    if (reduced || isInView) return
    const timer = window.setTimeout(() => setFallbackVisible(true), 800)
    return () => window.clearTimeout(timer)
  }, [reduced, isInView])

  const pillsVisible = reduced || isInView || fallbackVisible

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={cardRef}
      className="skills-card"
      onMouseMove={handleMouseMove}
      style={{ '--card-accent': group.color, height: '100%' } as CSSProperties}
    >
      <div className="skills-card-body">
        <h3 className="skills-card-title">
          <CategoryIcon label={group.label} />
          <span>{group.label}</span>
        </h3>
        <p className="skills-card-desc">
          {groupDescriptions[group.label] ?? ''}
        </p>
        <ul className="skill-chips">
          {group.items.map((item, index) => (
            <motion.li
              key={item}
              className="skill-chip"
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={pillsVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 0.3, delay: index * 0.03, ease: [0.16, 1, 0.3, 1] }
              }
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function SkillsSection() {
  const reduced = useReducedMotion() ?? false

  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="section-inner">
        <p className="section-kicker">
          <ScrambleText text="technical skills" triggerOnView />
        </p>
        <h2 className="section-title" id="skills-title">
          <WordReveal text="Skills &" />
          <WordReveal className="accent-mint" text="expertise" />
        </h2>
        <Reveal delay={0.05}>
          <p className="section-lede">
            The languages, models, and tools I reach for when turning an idea into a working system.
          </p>
        </Reveal>

        <div className="skills-bento">
          <div className="skills-bento-grid">
            {skillGroups.map((group, index) => (
              <FadeUp key={group.label} delay={index * 0.1} style={{ height: '100%' }}>
                <SkillCategoryCard group={group} reduced={reduced} />
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
