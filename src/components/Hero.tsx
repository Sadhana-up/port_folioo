import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { scrollToId } from '../hooks/useLenis'

const nameParts = ['Sadhana', 'Uprety']
const name = nameParts.join(' ')
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function Hero({ reduced: reducedProp }: { reduced?: boolean }) {
  const prefersReduced = useReducedMotion() ?? false
  const reduced = reducedProp ?? prefersReduced
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  return (
    <section ref={sectionRef} className="hero-section" id="top" aria-label="Introduction">
      <motion.div
        className="grid-overlay"
        aria-hidden="true"
        style={reduced ? undefined : { y: backgroundY }}
      />

      <motion.div
        className="hero"
        style={reduced ? undefined : { y: heroY, opacity: heroOpacity }}
      >
        <motion.p
          className="eyebrow"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduced
              ? { duration: 0.01 }
              : { duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }
          }
        >
          <span className="eyebrow-dot" /> hello, i&apos;m
        </motion.p>

        <motion.h1
          className="name"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduced
              ? { duration: 0.01 }
              : { duration: 0.75, delay: 0.24, ease: EASE_OUT_EXPO }
          }
          aria-label={name}
        >
          {nameParts.map((part) => (
            <span className="name-line" key={part} aria-hidden="true">
              {Array.from(part).map((letter, index) => (
                <span className="name-letter" key={`${letter}-${index}`}>
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </motion.h1>

        <svg className="squiggle" viewBox="0 0 560 22" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient
              id="squiggle-gradient"
              x1="6"
              y1="0"
              x2="554"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" style={{ stopColor: 'var(--coral)' }} />
              <stop offset="50%" style={{ stopColor: 'var(--mint)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--blue)' }} />
            </linearGradient>
          </defs>
          <motion.path
            d="M6 13 C 100 4, 185 19, 280 11 S 460 4, 554 12"
            fill="none"
            stroke="url(#squiggle-gradient)"
            strokeWidth="4.5"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            initial={reduced ? false : { strokeDashoffset: 1, opacity: 0 }}
            animate={{ strokeDashoffset: 0, opacity: 1 }}
            transition={
              reduced
                ? { duration: 0.01 }
                : { duration: 1.05, delay: 0.62, ease: EASE_OUT_EXPO }
            }
          />
        </svg>

        <motion.p
          className="hero-tagline"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduced
              ? { duration: 0.01 }
              : { duration: 0.65, delay: 0.95, ease: EASE_OUT_EXPO }
          }
        >
          Turning data, ideas, and algorithms into products people can use.
        </motion.p>
      </motion.div>

      <motion.a
        className="scroll-hint"
        href="#about"
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reduced
            ? { duration: 0.01 }
            : { duration: 0.55, delay: 1.2, ease: EASE_OUT_EXPO }
        }
        onClick={(e) => {
          e.preventDefault()
          scrollToId('about', reduced)
        }}
      >
        <span>scroll to explore</span>
        <svg
          className="scroll-hint-arrow"
          viewBox="0 0 16 20"
          width="12"
          height="15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="8" y1="2" x2="8" y2="17" />
          <polyline points="3.5 12.5 8 17 12.5 12.5" />
        </svg>
      </motion.a>
    </section>
  )
}
