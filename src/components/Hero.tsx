import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, DownloadIcon } from './Icons'
import { scrollToId } from '../hooks/useLenis'

const nameParts = ['Sadhana', 'Uprety']
const name = nameParts.join(' ')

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
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.6, delay: reduced ? 0 : 0.1 }}
        >
          <span className="eyebrow-dot" /> hello, i&apos;m
        </motion.p>

        <motion.h1
          className="name"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduced
              ? { duration: 0.01 }
              : { duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }
          }
          aria-label={name}
        >
          {nameParts.map((part) => (
            <span className="name-line" key={part} aria-hidden="true">
              {part}
            </span>
          ))}
        </motion.h1>

        <svg className="squiggle" viewBox="0 0 600 28" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="squiggle-gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" style={{ stopColor: 'var(--coral)' }} />
              <stop offset="30%" style={{ stopColor: 'var(--yellow)' }} />
              <stop offset="60%" style={{ stopColor: 'var(--mint)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--blue)' }} />
            </linearGradient>
          </defs>
          <motion.path
            d="M4 17 C 70 3, 140 25, 210 13 S 350 3, 420 15 S 540 6, 596 14"
            fill="none"
            stroke="url(#squiggle-gradient)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="640"
            initial={reduced ? false : { strokeDashoffset: 640, opacity: 0 }}
            animate={{ strokeDashoffset: 0, opacity: 1 }}
            transition={{ duration: reduced ? 0.01 : 1.2, delay: reduced ? 0 : 0.85, ease: 'easeInOut' }}
          />
        </svg>

        <motion.p
          className="hero-tagline"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.6, delay: reduced ? 0 : 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          I build ML products, from AI skincare to private semantic search.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.55, delay: reduced ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="hero-cta hero-cta--primary" href="#projects">
            View projects <ArrowUpRight className="hero-cta-icon" />
          </a>
          <a
            className="hero-cta"
            href="/resume.pdf"
            download="Sadhana-Uprety-Resume.pdf"
            title="Placeholder resume — replace /public/resume.pdf"
          >
            <DownloadIcon className="hero-cta-icon" />
            Download resume
            <span className="sr-only"> (placeholder PDF)</span>
          </a>
        </motion.div>
      </motion.div>

      <a
        className="scroll-hint"
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          scrollToId('about', reduced)
        }}
      >
        scroll to explore ↓
      </a>
    </section>
  )
}
