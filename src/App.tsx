import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { Hero } from './components/Hero'
import { MoonIcon, SunIcon } from './components/Icons'
import { ScrollProgress } from './components/ScrollProgress'
import { SkillsSection } from './components/SkillsSection'
import { TimelineSection } from './components/TimelineSection'
import { journeyCards } from './data/content'
import { useActiveSection } from './hooks/useActiveSection'
import { scrollToId } from './hooks/useLenis'
import { useNavShrink } from './hooks/useNavShrink'
import { useGlare } from './hooks/useGlare'
import { ScrambleText, useMagnetic } from './hooks/useTextMotion'

type Theme = 'light' | 'dark'

const navSectionIds = ['about', 'journey', 'projects', 'skills', 'contact']

const getInitialTheme = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'

export default function App() {
  const reduced = useReducedMotion() ?? false
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const activeSection = useActiveSection(navSectionIds)
  const highlightedSection = activeSection
  const navShrunk = useNavShrink()
  const themeToggleRef = useRef<HTMLButtonElement>(null)

  useMagnetic(themeToggleRef, { disabled: reduced })

  // Glow parallax refs
  const glowElementRefs = navSectionIds.map(
    (id) => document.getElementById(id) as HTMLDivElement | null
  ).filter(Boolean) as HTMLDivElement[]

  useGlare(glowElementRefs, 0.3)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.style.colorScheme = theme
    localStorage.setItem('portfolio-theme', theme)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#17161A' : '#F7F4ED')
  }, [theme])

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  const handleScrollTo = (id: string) => {
    requestAnimationFrame(() => {
      scrollToId(id, reduced)
    })
  }

  const handleAnchor = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    handleScrollTo(id)
  }

  return (
    <div className={`app${reduced ? ' reduce-motion' : ''}`}>
      <ScrollProgress />

      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <nav
        className={`site-nav${navShrunk ? ' site-nav--shrunk' : ''}`}
        aria-label="Main navigation"
      >
        <div className="nav-inner">
          <div className="nav-links">
            <a
              className={`nav-link${highlightedSection === 'about' ? ' is-active' : ''}`}
              href="#about"
              aria-current={highlightedSection === 'about' ? 'location' : undefined}
              onClick={handleAnchor('about')}
            >
              <ScrambleText text="About" />
            </a>
            <a
              className={`nav-link nav-link--experience${highlightedSection === 'journey' ? ' is-active' : ''}`}
              href="#journey"
              aria-current={highlightedSection === 'journey' ? 'location' : undefined}
              onClick={handleAnchor('journey')}
            >
              <ScrambleText text="Experience" />
            </a>
            <a
              className={`nav-link${highlightedSection === 'projects' ? ' is-active' : ''}`}
              href="#projects"
              aria-current={highlightedSection === 'projects' ? 'location' : undefined}
              onClick={handleAnchor('projects')}
            >
              <ScrambleText text="Projects" />
            </a>
            <a
              className={`nav-link${highlightedSection === 'skills' ? ' is-active' : ''}`}
              href="#skills"
              aria-current={highlightedSection === 'skills' ? 'location' : undefined}
              onClick={handleAnchor('skills')}
            >
              <ScrambleText text="Skills" />
            </a>
            <a
              className={`nav-link${highlightedSection === 'contact' ? ' is-active' : ''}`}
              href="#contact"
              aria-current={highlightedSection === 'contact' ? 'location' : undefined}
              onClick={handleAnchor('contact')}
            >
              <ScrambleText text="Contact" />
            </a>
            <button
              ref={themeToggleRef}
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>
      </nav>

      <main id="content" tabIndex={-1}>
      <Hero reduced={reduced} />

        <AboutSection />

        <div className="divider" />

        <div className="explore" id="explore">
          <TimelineSection cards={journeyCards} />
          <SkillsSection />
        </div>

        <ContactSection />
      </main>

      <div className="grain-overlay" />

      <footer className="site-footer">
        <div className="footer-initials">
          SD
        </div>
        <span>© 2026 Sadhana Uprety & Data Science & AI</span>
        <div className="footer-links">
          <a className="footer-top" href="#top" onClick={handleAnchor('top')}>
            back to top ↑
          </a>
          <a
            className="footer-top"
            href="mailto:upretysadhana@gmail.com"
            target="_blank"
            rel="noreferrer"
          >
            email
          </a>
          <a
            className="footer-top"
            href="https://linkedin.com/in/sadhana-uprety"
            target="_blank"
            rel="noreferrer"
          >
            linkedin
          </a>
          <a
            className="footer-top"
            href="https://github.com/Sadhana-up"
            target="_blank"
            rel="noreferrer"
          >
            github
          </a>
        </div>
      </footer>
    </div>
  )
}
