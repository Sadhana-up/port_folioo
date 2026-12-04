import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export type WordSegment = {
  text: string
  className?: string
  suffix?: ReactNode
}

/**
 * Splits heading segments into words, each wrapped in an overflow-hidden mask,
 * sliding up from translateY(110%) to 0 with 70ms stagger when entering the viewport.
 */
export function WordReveal({
  segments,
  className,
  id,
  as: Tag = 'h2',
}: {
  segments: WordSegment[]
  className?: string
  id?: string
  as?: 'h1' | 'h2' | 'h3'
}) {
  const reduced = useReducedMotion() ?? false
  const ref = useRef<HTMLHeadingElement>(null)
  const [visible, setVisible] = useState(reduced)

  useEffect(() => {
    if (reduced) {
      setVisible(true)
      return
    }

    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(el)

    return () => observer.disconnect()
  }, [reduced])

  if (reduced) {
    return (
      <Tag ref={ref} id={id} className={className}>
        {segments.map((seg, i) => (
          <span key={i} className={seg.className}>
            {seg.text}
            {seg.suffix}
            {i < segments.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    )
  }

  // Flatten segments into individual words while preserving segment className and suffix on the last word of a segment
  const words: Array<{ word: string; className?: string; suffix?: ReactNode }> = []
  segments.forEach((seg) => {
    const parts = seg.text.trim().split(/\s+/)
    parts.forEach((word, idx) => {
      words.push({
        word,
        className: seg.className,
        suffix: idx === parts.length - 1 ? seg.suffix : undefined,
      })
    })
  })

  return (
    <Tag ref={ref} id={id} className={className}>
      {words.map((item, idx) => (
        <span
          key={`${item.word}-${idx}`}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'bottom',
            marginRight: idx < words.length - 1 ? '0.25em' : 0,
          }}
        >
          <motion.span
            className={item.className}
            style={{ display: 'inline-block' }}
            initial={{ y: '110%' }}
            animate={visible ? { y: '0%' } : { y: '110%' }}
            transition={{
              duration: 0.6,
              delay: idx * 0.07,
              ease: [0.2, 0.7, 0.2, 1],
            }}
          >
            {item.word}
            {item.suffix}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/**
 * Paragraph whose words start at 25% opacity and fill to 100% one by one
 * as it scrolls from the bottom to the middle of the viewport.
 */
export function ScrollFillText({
  text,
  className,
}: {
  text: string
  className?: string
}) {
  const reduced = useReducedMotion() ?? false
  const ref = useRef<HTMLParagraphElement>(null)
  const words = text.split(' ')
  const [filledCount, setFilledCount] = useState(() => (reduced ? words.length : 0))

  useEffect(() => {
    if (reduced) {
      setFilledCount(words.length)
      return
    }

    const el = ref.current
    if (!el) return

    let rafId = 0
    let active = false

    const update = () => {
      rafId = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.5)))
      const nextCount = Math.round(progress * words.length)
      setFilledCount((prev) => (nextCount > prev ? nextCount : prev))
    }

    const onScroll = () => {
      if (!active || rafId) return
      rafId = window.requestAnimationFrame(update)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.some((entry) => entry.isIntersecting)
        if (intersecting && !active) {
          active = true
          update()
          window.addEventListener('scroll', onScroll, { passive: true })
          window.addEventListener('resize', onScroll, { passive: true })
        } else if (!intersecting && active) {
          active = false
          window.removeEventListener('scroll', onScroll)
          window.removeEventListener('resize', onScroll)
          if (rafId) {
            window.cancelAnimationFrame(rafId)
            rafId = 0
          }
        }
      },
      { rootMargin: '50px 0px 50px 0px' },
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [reduced, words.length])

  if (reduced) {
    return (
      <p ref={ref} className={className}>
        {text}
      </p>
    )
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            opacity: idx < filledCount ? 1 : 0.25,
            transition: 'opacity 0.16s ease',
          }}
        >
          {word}
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  )
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

/**
 * Mono text that scrambles through A-Z / 0-9 for ~400ms and settles left-to-right.
 * Triggers on hover, and optionally once when entering the viewport.
 */
export function ScrambleText({
  text,
  triggerOnView = false,
}: {
  text: string
  triggerOnView?: boolean
}) {
  const reduced = useReducedMotion() ?? false
  const spanRef = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(text)
  const rafRef = useRef(0)

  const runScramble = useCallback(() => {
    if (reduced) return
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current)

    const duration = 400
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const settled = Math.floor(progress * text.length)

      let next = ''
      for (let i = 0; i < text.length; i += 1) {
        const ch = text[i]
        if (i < settled || ch === ' ') {
          next += ch
        } else {
          next += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
        }
      }
      setDisplay(next)

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(tick)
      } else {
        setDisplay(text)
        rafRef.current = 0
      }
    }

    rafRef.current = window.requestAnimationFrame(tick)
  }, [reduced, text])

  useEffect(() => {
    setDisplay(text)
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    }
  }, [text])

  useEffect(() => {
    if (reduced || !triggerOnView) return
    const el = spanRef.current
    if (!el || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runScramble()
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(el)

    return () => observer.disconnect()
  }, [reduced, triggerOnView, runScramble])

  if (reduced) {
    return <>{text}</>
  }

  return (
    <span
      ref={spanRef}
      onMouseEnter={runScramble}
      style={{ display: 'inline-block', whiteSpace: 'pre' }}
    >
      {display}
    </span>
  )
}

/**
 * Shifts an element up to `maxShift` px toward the cursor when within `radius` px,
 * easing back on leave. Uses transform only and disables listener when off-screen.
 */
export function useMagnetic<T extends HTMLElement>(
  ref: RefObject<T | null>,
  {
    disabled = false,
    maxShift = 6,
    radius = 80,
  }: {
    disabled?: boolean
    maxShift?: number
    radius?: number
  } = {},
) {
  const reduced = useReducedMotion() ?? false

  useEffect(() => {
    const el = ref.current
    if (!el || disabled || reduced) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    let rafId = 0
    let active = false
    let lastX = 0
    let lastY = 0

    el.style.transition = 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)'

    const reset = () => {
      el.style.transform = 'translate3d(0px, 0px, 0)'
    }

    const update = () => {
      rafId = 0
      const rect = el.getBoundingClientRect()
      const dxOut = Math.max(rect.left - lastX, 0, lastX - rect.right)
      const dyOut = Math.max(rect.top - lastY, 0, lastY - rect.bottom)
      const distFromBox = Math.hypot(dxOut, dyOut)

      if (distFromBox > radius) {
        reset()
        return
      }

      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = lastX - cx
      const dy = lastY - cy
      const dist = Math.hypot(dx, dy) || 1
      const strength = 1 - distFromBox / radius
      const scale = Math.min(1, dist / Math.max(rect.width / 2, 40))
      const tx = (dx / dist) * maxShift * strength * scale
      const ty = (dy / dist) * maxShift * strength * scale
      el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!active) return
      lastX = e.clientX
      lastY = e.clientY
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }

    const enable = () => {
      if (active) return
      active = true
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      document.addEventListener('mouseleave', reset)
    }

    const disable = () => {
      if (!active) return
      active = false
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mouseleave', reset)
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
      reset()
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        enable()
      } else {
        disable()
      }
    })
    observer.observe(el)

    return () => {
      observer.disconnect()
      disable()
      el.style.transform = ''
      el.style.transition = ''
    }
  }, [ref, disabled, reduced, maxShift, radius])
}
