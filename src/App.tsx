import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState, type MouseEvent } from 'react'
import { AboutPanel } from './components/AboutPanel'
import { ContactSection } from './components/ContactSection'
import { Hero } from './components/Hero'
import { MoonIcon, SunIcon } from './components/Icons'
import { ScrollProgress } from './components/ScrollProgress'
import { SkillsSection } from './components/SkillsSection'
import { TimelineSection } from './components/TimelineSection'
import { about } from './data/content'
import { SpotlightCard } from './components/SpotlightCard'
import { Reveal, RevealGroup } from './components/Reveal'
import { journeyCards } from './data/content'
import { useActiveSection } from './hooks/useActiveSection'
import { useSmoothScroll, scrollToId } from './hooks/useLenis'
import { useNavShrink } from './hooks/useNavShrink'
import { useGlare } from './hooks/useGlare'

type Theme = 'light' | 'dark'

const navSectionIds = ['journey', 'projects', 'skills', 'contact']

const getInitialTheme = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'

export default function App() {
  const reduced = useReducedMotion() ?? false
  const [aboutOpen, setAboutOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const activeSection = useActiveSection(navSectionIds)
  const highlightedSection = aboutOpen ? null : activeSection
  const navShrunk = useNavShrink()

  // Lenis smooth scroll
  useSmoothScroll(reduced)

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

  useEffect(() => {
    if (!aboutOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setAboutOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [aboutOpen])

  const closeAbout = () => setAboutOpen(false)
  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  const handleScrollTo = (id: string) => {
    setAboutOpen(false)
    document.body.style.overflow = ''
    requestAnimationFrame(() => {
      scrollToId(id, reduced)
    })
  }

  const handleAnchor = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    handleScrollTo(id)
  }

  return (
    <div className={`app${reduced ? ' reduce-motion' : ''}${aboutOpen ? ' panel-open' : ''}`}>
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
            <motion.button
              className={`nav-link${aboutOpen ? ' is-active' : ''}`}
              type="button"
              onClick={() => setAboutOpen(true)}
              aria-expanded={aboutOpen}
              aria-haspopup="dialog"
              aria-controls={aboutOpen ? 'panel-about' : undefined}
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              About
            </motion.button>
            <a
              className={`nav-link nav-link--experience${highlightedSection === 'journey' ? ' is-active' : ''}`}
              href="#journey"
              aria-current={highlightedSection === 'journey' ? 'location' : undefined}
              onClick={handleAnchor('journey')}
            >
              Experience
            </a>
            <a
              className={`nav-link${highlightedSection === 'projects' ? ' is-active' : ''}`}
              href="#projects"
              aria-current={highlightedSection === 'projects' ? 'location' : undefined}
              onClick={handleAnchor('projects')}
            >
              Projects
            </a>
            <a
              className={`nav-link${highlightedSection === 'skills' ? ' is-active' : ''}`}
              href="#skills"
              aria-current={highlightedSection === 'skills' ? 'location' : undefined}
              onClick={handleAnchor('skills')}
            >
              Skills
            </a>
            <a
              className={`nav-link${highlightedSection === 'contact' ? ' is-active' : ''}`}
              href="#contact"
              aria-current={highlightedSection === 'contact' ? 'location' : undefined}
              onClick={handleAnchor('contact')}
            >
              Contact
            </a>
            <motion.button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </motion.button>
          </div>
        </div>
      </nav>

      <main id="content" tabIndex={-1}>
      <Hero reduced={reduced} />

        <section id="about" className="section about-section">
          <div className="section-inner">
            <RevealGroup>
              <Reveal delay={0.1}>
                <p className="section-kicker">about</p>
                <h2 className="section-title">
                  About <span className="accent-coral">me</span>
                </h2>
              </Reveal>

              <div className="about-bento">
                <div className="about-text">
                  <p>
                    I'm <span className="accent-coral">Sadhana</span>, a third-year <span className="accent-coral">BSc Data Science</span> student at <span className="accent-coral">Kathmandu University</span> (<span className="accent-coral">2024</span>–<span className="accent-coral">2028</span>), based in <span className="accent-coral">Nepal</span>. I like <span className="accent-coral">mathematics</span>, <span className="accent-coral">statistics</span>, and <span className="accent-coral">AI</span> — and I build <span className="accent-coral">ML</span> products with them, from an <span className="accent-coral">AI</span> skincare advisor to private semantic search.
                  </p>
                </div>

                <div className="about-stack">
                  {about.facts.map((fact, _i) => (
                    <SpotlightCard key={fact.label} className="surface-light">
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: 12,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: '"DM Mono", monospace',
                            fontSize: '0.85rem',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: 'var(--muted)',
                          }}
                        >
                          {fact.label}
                        </span>
                        <span
                          style={{
                            fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
                            fontWeight: 600,
                          }}
                        >
                          {fact.value}
                        </span>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </div>
            </RevealGroup>
          </div>
        </section>

        <div className="divider" />

        <div className="explore" id="explore">
          <TimelineSection cards={journeyCards} reduced={reduced} />
          <SkillsSection />
        </div>

        <ContactSection />
      </main>

      <div className="grain-overlay" />

      <AboutPanel
        open={aboutOpen}
        reduced={reduced}
        onClose={closeAbout}
        onExplore={() => handleScrollTo('journey')}
      />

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
