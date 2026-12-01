import { contactLinks } from '../data/content'
import { MailIcon, LinkedInIcon, GitHubIcon } from './Icons'
import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ArrowUpRight } from './Icons'

const contactIcons = {
  Email: MailIcon,
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
}

export function ContactSection() {
  const reduced = useReducedMotion() ?? false

  // Word-by-word reveal state
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (reduced) {
      setRevealed({})
      return
    }

    const words = ['Lets', 'build', 'something', 'together']
    const states: Record<string, boolean> = {}

    words.forEach((word, i) => {
      setTimeout(() => {
        states[word] = true
        setRevealed({ ...states })
      }, 120 * i)
    })

    return () => {
      setRevealed({})
    }
  }, [reduced])

  // Build the word spans with revealed state
  const words = ['Lets', 'build', 'something', 'together']

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="section-inner">
        <div className="contact-card">
          <div className="contact-copy">
            <p className="section-kicker contact-kicker">contact</p>

            <div className="contact-statement">
              {words.map((word, i) => (
                <span
                  key={i}
                  className="word"
                  style={{
                    opacity: revealed[word] ? 1 : 0,
                    transform: revealed[word] ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'opacity 0.3s ease, transform 0.3s ease',
                  }}
                >
                  {word}
                </span>
              ))}
              <span className="word-space" style={{ opacity: 1, transform: 'translateY(0)' }}>
                &
              </span>
            </div>

            <div className="contact-glow" />
          </div>

          <p className="section-lede contact-lede">
            I&apos;m open to internships, collaborations, and conversations about data, AI, and
            good problems.
          </p>
          <p className="contact-closing">
            Based in Nepal — open to remote work and thoughtful projects.
          </p>
        </div>

        <ul className="contact-list">
          {contactLinks.map((link) => {
            const Icon = contactIcons[link.label as keyof typeof contactIcons] ?? null
            return (
              <li key={link.label}>
                <a
                  className="contact-row"
                  href={link.href}
                  {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <span className="contact-label">{link.label}</span>
                  <span className="contact-value">
                    {Icon ? (
                      <Icon className="contact-icon" />
                    ) : null}
                    {link.value}
                  </span>
                  <ArrowUpRight className="panel-arrow" />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}