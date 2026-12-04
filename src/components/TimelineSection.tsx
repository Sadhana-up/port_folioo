import { useRef, type ReactNode } from 'react'
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from 'framer-motion'
import type { StackCardData } from '../data/content'
import { ScrambleText } from '../hooks/useTextMotion'
import WordReveal from './WordReveal'

type TimelineSectionProps = {
  cards: StackCardData[]
}

function ScrubbedItem({
  progress,
  index,
  as = 'div',
  children,
}: {
  progress: MotionValue<number>
  index: number
  as?: 'div' | 'li'
  children: ReactNode
}) {
  const start = Math.min(0.7, 0.2 + index * 0.1)
  const end = Math.min(1, start + 0.3)
  const opacity = useTransform(progress, [start, end], [0, 1])
  const y = useTransform(progress, [start, end], [16, 0])

  if (as === 'li') {
    return <motion.li style={{ opacity, y }}>{children}</motion.li>
  }

  return <motion.div style={{ opacity, y }}>{children}</motion.div>
}

function TimelineEntry({
  card,
  entryIndex,
  totalEntries,
  lineProgress,
}: {
  card: StackCardData
  entryIndex: number
  totalEntries: number
  lineProgress: MotionValue<number>
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'start 40%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
  })

  const opacity = useTransform(smoothProgress, [0, 1], [0, 1])
  const cardY = useTransform(smoothProgress, [0, 1], [80, 0])
  const dateX = useTransform(smoothProgress, [0, 1], [-60, 0])
  const dateOpacity = useTransform(smoothProgress, [0, 0.6], [0, 1])

  const dotStart = totalEntries > 1 ? (entryIndex / totalEntries) * 0.75 + 0.05 : 0.1
  const dotEnd = Math.min(1, dotStart + 0.08)
  const dotScale = useTransform(lineProgress, [dotStart, dotEnd], [0, 1])

  const hasPresent = card.range.includes('Present')
  const rangeParts = hasPresent ? card.range.split('Present') : [card.range]

  let itemIndex = 0

  return (
    <motion.div
      ref={ref}
      className="timeline-entry"
      style={{ '--entry-accent': card.color } as MotionStyle}
    >
      <motion.div className="timeline-date" style={{ opacity: dateOpacity, x: dateX }}>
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
      </motion.div>

      <motion.div className="timeline-card" style={{ opacity, y: cardY }}>
        <motion.span
          className="timeline-dot"
          style={{ scale: dotScale }}
          aria-hidden="true"
        />

        <ScrubbedItem progress={smoothProgress} index={itemIndex++}>
          <p className="timeline-card-kicker">{card.label}</p>
        </ScrubbedItem>

        <ScrubbedItem progress={smoothProgress} index={itemIndex++}>
          <h3 className="timeline-card-title">{card.title}</h3>
        </ScrubbedItem>

        <ScrubbedItem progress={smoothProgress} index={itemIndex++}>
          <p className="timeline-card-sub">{card.subtitle}</p>
        </ScrubbedItem>

        {card.points?.length ? (
          <ul className="timeline-points">
            {card.points.map((point) => {
              const current = itemIndex++
              return (
                <ScrubbedItem key={point} as="li" progress={smoothProgress} index={current}>
                  {point}
                </ScrubbedItem>
              )
            })}
          </ul>
        ) : null}
      </motion.div>
    </motion.div>
  )
}

export function TimelineSection({ cards }: TimelineSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 70%', 'end 60%'],
  })
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
  })

  return (
    <MotionConfig reducedMotion="never">
      <section
        ref={sectionRef}
        id="journey"
        className="section timeline-section"
        aria-labelledby="experience-title"
      >
        <div className="section-inner timeline-inner">
          <div className="timeline-head">
            <p className="section-kicker">
              <ScrambleText text="journey" triggerOnView />
            </p>
            <h2 className="section-title" id="experience-title">
              <WordReveal text="Experience" />
            </h2>
          </div>

          <div className="timeline-entries">
            {cards.map((card, index) => (
              <TimelineEntry
                key={card.title}
                card={card}
                entryIndex={index}
                totalEntries={cards.length}
                lineProgress={lineScaleY}
              />
            ))}

            <div
              className="timeline-rail"
              style={{ gridRow: `1 / span ${cards.length}` }}
              aria-hidden="true"
            >
              <motion.div
                className="timeline-rail-fill"
                style={{ scaleY: lineScaleY }}
              />
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
