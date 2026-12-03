import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { contactLinks } from '../data/content'
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

const contactIcons = {
  Email: MailIcon,
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
}

const statementWords = ["Let's", 'build', 'something', 'together']

export function ContactSection() {
  const reduced = useReducedMotion() ?? false
  const sectionRef = useRef<HTMLElement>(null)
  const [revealedCount, setRevealedCount] = useState<number>(() =>
    reduced ? statementWords.length : 0,
  )

  useEffect(() => {
    if (reduced) {
      setRevealedCount(statementWords.length)
      return
    }

    let timers: number[] = []
    let started = false

    const startReveal = () => {
      if (started) return
      started = true
      statementWords.forEach((_, i) => {
        const id = window.setTimeout(() => {
          setRevealedCount((prev) => Math.max(prev, i + 1))
        }, 90 * i)
        timers.push(id)
      })
    }

    // Safety fallback so words never stay at opacity 0 if observer doesn't fire
    const fallbackId = window.setTimeout(startReveal, 800)

    const el = sectionRef.current
    let observer: IntersectionObserver | null = null
    if (el && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            startReveal()
            observer?.disconnect()
          }
        },
        { threshold: 0.05 },
      )
      observer.observe(el)
    } else {
      startReveal()
    }

    return () => {
      window.clearTimeout(fallbackId)
      timers.forEach((id) => window.clearTimeout(id))
      observer?.disconnect()
    }
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section contact-section"
      aria-labelledby="contact-title"
    >
      <div className="contact-bg" aria-hidden="true">
        <span className="contact-bg-line contact-bg-line--1" />
        <span className="contact-bg-line contact-bg-line--2" />
        <span className="contact-bg-circle" />
      </div>

      <div className="section-inner">
        <div className="contact-card">
          <div className="contact-copy">
            <p className="section-kicker contact-kicker">contact</p>

            <h2 className="section-title contact-statement" id="contact-title">
              {statementWords.map((word, i) => {
                const isVisible = reduced || i < revealedCount
                return (
                  <span
                    key={word}
                    className={`word${isVisible ? ' is-visible' : ''}`}
                    style={
                      reduced
                        ? undefined
                        : {
                            opacity: isVisible ? 1 : 0,
                            transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
                          }
                    }
                  >
                    {word}
                  </span>
                )
              })}
            </h2>

            <p className="contact-closing">
              Based in Nepal — open to remote work and thoughtful projects.
            </p>
          </div>

          <div className="contact-right">
            <p className="section-lede contact-lede">
              I&apos;m open to internships, collaborations, and conversations about data, AI, and
              good problems.
            </p>

            <ul className="contact-list">
              {contactLinks.map((link) => {
                const Icon = contactIcons[link.label as keyof typeof contactIcons] ?? null
                return (
                  <li key={link.label}>
                    <a
                      className="contact-row"
                      href={link.href}
                      {...(link.href.startsWith('http')
                        ? { target: '_blank', rel: 'noreferrer' }
                        : {})}
                    >
                      <span className="contact-label">{link.label}</span>
                      <span className="contact-value">
                        {Icon ? <Icon className="contact-icon" /> : null}
                        {link.value}
                      </span>
                      <ArrowUpRight className="panel-arrow" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
