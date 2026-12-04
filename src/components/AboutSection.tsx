import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import FadeUp from './FadeUp'
import WordReveal from './WordReveal'
import { ScrambleText } from '../hooks/useTextMotion'

function DataScienceArt() {
  return (
    <svg
      className="role-svg role-svg--data"
      viewBox="0 0 96 96"
      aria-hidden="true"
      focusable="false"
    >
      <rect className="bar bar--1" x="15" y="54" width="11" height="24" rx="3" />
      <rect className="bar bar--2" x="31" y="40" width="11" height="38" rx="3" />
      <rect className="bar bar--3" x="47" y="26" width="11" height="52" rx="3" />
      <rect className="bar bar--4" x="63" y="12" width="11" height="66" rx="3" />
      <path className="trend" d="M20.5 50 L36.5 36 L52.5 22 L68.5 8" pathLength={1} />
      <circle className="trend-dot" cx="68.5" cy="8" r="3" />
    </svg>
  )
}

function WebDevArt() {
  return (
    <svg
      className="role-svg role-svg--web"
      viewBox="0 0 96 96"
      aria-hidden="true"
      focusable="false"
    >
      <rect className="browser" x="13" y="18" width="70" height="60" rx="8" />
      <path className="browser-bar" d="M13 32 H83" />
      <circle className="browser-dot" cx="23" cy="25" r="2.2" />
      <circle className="browser-dot" cx="31" cy="25" r="2.2" />
      <circle className="browser-dot" cx="39" cy="25" r="2.2" />
      <line className="code-line code-line--1" x1="24" y1="45" x2="64" y2="45" pathLength={1} />
      <line className="code-line code-line--2" x1="24" y1="56" x2="54" y2="56" pathLength={1} />
      <line className="code-line code-line--3" x1="24" y1="67" x2="60" y2="67" pathLength={1} />
      <line className="cursor" x1="64" y1="63" x2="64" y2="71" />
    </svg>
  )
}

function SystemDesignArt() {
  return (
    <svg
      className="role-svg role-svg--sys"
      viewBox="0 0 96 96"
      aria-hidden="true"
      focusable="false"
    >
      <line className="edge" x1="17" y1="32" x2="17" y2="64" />
      <line className="edge" x1="79" y1="32" x2="79" y2="64" />
      <line className="edge" x1="17" y1="32" x2="48" y2="48" />
      <line className="edge" x1="17" y1="64" x2="48" y2="48" />
      <line className="edge" x1="48" y1="48" x2="79" y2="32" />
      <line className="edge" x1="48" y1="48" x2="79" y2="64" />
      <circle className="node" cx="17" cy="32" r="6.5" />
      <circle className="node" cx="17" cy="64" r="6.5" />
      <circle className="node" cx="48" cy="48" r="6.5" />
      <circle className="node" cx="79" cy="32" r="6.5" />
      <circle className="node" cx="79" cy="64" r="6.5" />
      <circle className="packet packet--1" r="2.5" />
      <circle className="packet packet--2" r="2.5" />
      <circle className="packet packet--3" r="2.5" />
    </svg>
  )
}

const aiLayers: Array<Array<{ x: number; y: number }>> = [
  [
    { x: 16, y: 30 },
    { x: 16, y: 48 },
    { x: 16, y: 66 },
  ],
  [
    { x: 48, y: 20 },
    { x: 48, y: 40 },
    { x: 48, y: 60 },
    { x: 48, y: 80 },
  ],
  [
    { x: 80, y: 38 },
    { x: 80, y: 58 },
  ],
]

function AiArt() {
  const nodes: Array<{ x: number; y: number }> = []
  aiLayers.forEach((layer) => layer.forEach((node) => nodes.push(node)))

  const lines: Array<{ x1: number; y1: number; x2: number; y2: number; delay: number }> = []
  for (let layer = 0; layer < aiLayers.length - 1; layer += 1) {
    aiLayers[layer].forEach((from, fromIndex) => {
      aiLayers[layer + 1].forEach((to, toIndex) => {
        lines.push({
          x1: from.x,
          y1: from.y,
          x2: to.x,
          y2: to.y,
          delay: layer * 0.18 + fromIndex * 0.03 + toIndex * 0.01,
        })
      })
    })
  }

  return (
    <svg className="role-svg role-svg--ai" viewBox="0 0 96 96" aria-hidden="true" focusable="false">
      {lines.map((line, index) => (
        <line
          key={`line-${index}`}
          className="neural-line"
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          style={{ animationDelay: `calc(var(--role-speed) * ${line.delay.toFixed(3)})` }}
        />
      ))}
      {nodes.map((node, index) => (
        <circle
          key={`node-${index}`}
          className="neural-node"
          cx={node.x}
          cy={node.y}
          r={5}
          style={{ animationDelay: `calc(var(--role-speed) * ${(index * 0.06).toFixed(3)})` }}
        />
      ))}
    </svg>
  )
}

const roles = [
  { title: 'Data Science', Art: DataScienceArt },
  { title: 'Web Development', Art: WebDevArt },
  { title: 'System Design', Art: SystemDesignArt },
  { title: 'AI & ML', Art: AiArt },
]

export function AboutSection() {
  const reduced = useReducedMotion() ?? false
  const cardsRef = useRef<HTMLDivElement>(null)
  const [rolesVisible, setRolesVisible] = useState(reduced)

  useEffect(() => {
    if (reduced) {
      setRolesVisible(true)
      return
    }

    const el = cardsRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setRolesVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRolesVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)

    return () => observer.disconnect()
  }, [reduced])

  return (
    <section id="about" className="section about-section">
      <div className="section-inner about-inner">
        <p className="about-label">
          <ScrambleText text="Introduction" triggerOnView />
        </p>

        <h2 className="section-title about-title">
          <WordReveal text="Overview" />
          <WordReveal className="accent-coral period-reveal" text="." />
        </h2>

        <p className="about-text">
          <WordReveal
            stagger={0.02}
            text="I'm a developer who turns data and ideas into working products. I work across Python and the modern web stack, and I enjoy the full path from a raw dataset to a model to a clean, scalable interface. I learn fast, communicate clearly, and care about solutions that are efficient and solve real problems. Let's work together to bring your ideas to life."
          />
        </p>

        <div ref={cardsRef} className="about-cards">
          {roles.map(({ title, Art }, index) => (
            <FadeUp key={title} delay={index * 0.1} className="about-card-wrap">
              <article className="about-card">
                <span className="about-card-icon">
                  <Art />
                </span>
                {reduced ? (
                  <h3 className="about-card-title">{title}</h3>
                ) : (
                  <motion.h3
                    className="about-card-title"
                    initial={{ opacity: 0, y: 12 }}
                    animate={rolesVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.1,
                      ease: [0.2, 0.7, 0.2, 1],
                    }}
                  >
                    {title}
                  </motion.h3>
                )}
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
