import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { contactLinks, type ContactLink } from '../data/content'
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import { ScrambleText, useMagnetic } from '../hooks/useTextMotion'
import FadeUp from './FadeUp'
import WordReveal from './WordReveal'

const contactIcons = {
  Email: MailIcon,
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
}

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function formatKathmanduTime(): string {
  const formatted = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kathmandu',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date())
  return `Kathmandu · ${formatted} NPT`
}

function MagneticContactRow({
  link,
  copied,
  reduced,
  onCopy,
}: {
  link: ContactLink
  copied: boolean
  reduced: boolean
  onCopy: (email: string) => void
}) {
  const rowRef = useRef<HTMLLIElement>(null)
  useMagnetic(rowRef, { disabled: reduced })

  const Icon = contactIcons[link.label as keyof typeof contactIcons] ?? null
  const isEmail = link.label === 'Email'

  return (
    <li ref={rowRef} className="contact-row-item">
      <a
        className="contact-row"
        href={link.href}
        {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        <span className="contact-label">{link.label}</span>
        <span className="contact-value">
          {Icon ? <Icon className="contact-icon" /> : null}
          {link.value}
        </span>
        <ArrowUpRight className="panel-arrow" />
      </a>
      {isEmail ? (
        <button
          type="button"
          className={`contact-copy-btn${copied ? ' is-copied' : ''}`}
          onClick={() => onCopy(link.value)}
          aria-label={copied ? 'Email copied' : 'Copy email address'}
          title={copied ? 'Copied' : 'Copy email'}
        >
          {copied ? (
            <>
              <CheckIcon className="contact-copy-icon" />
              <span className="contact-copy-label">Copied</span>
            </>
          ) : (
            <CopyIcon className="contact-copy-icon" />
          )}
        </button>
      ) : null}
    </li>
  )
}

export function ContactSection() {
  const reduced = useReducedMotion() ?? false
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)
  const [kathmanduTime, setKathmanduTime] = useState<string>(formatKathmanduTime)

  useEffect(() => {
    const updateClock = () => setKathmanduTime(formatKathmanduTime())
    updateClock()
    const intervalId = window.setInterval(updateClock, 60_000)
    return () => window.clearInterval(intervalId)
  }, [])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }

    setCopied(true)
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <section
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
        <FadeUp className="contact-card">
          <div className="contact-copy">
            <p className="section-kicker contact-kicker">
              <ScrambleText text="contact" triggerOnView />
            </p>

            <h2 className="section-title contact-statement" id="contact-title">
              <WordReveal text="Let's build something together" />
            </h2>

            <p className="contact-closing">
              Based in Nepal — open to remote work and thoughtful projects.
            </p>

            <div className="contact-meta">
              <p className="contact-clock">{kathmanduTime}</p>
              <p className="contact-status">
                <span className="contact-status-dot" aria-hidden="true" />
                Open to opportunities
              </p>
            </div>
          </div>

          <div className="contact-right">
            <p className="section-lede contact-lede">
              I&apos;m open to internships, collaborations, and conversations about data, AI, and
              good problems.
            </p>

            <ul className="contact-list">
              {contactLinks.map((link) => (
                <MagneticContactRow
                  key={link.label}
                  link={link}
                  copied={copied}
                  reduced={reduced}
                  onCopy={handleCopyEmail}
                />
              ))}
            </ul>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
