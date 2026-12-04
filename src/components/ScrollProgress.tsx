import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Thin accent-colored bar at the very top of the page.
 * Updates scaleX via requestAnimationFrame. Hidden under reduced motion.
 */
export function ScrollProgress() {
  const reduced = useReducedMotion() ?? false
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced) return
    const bar = barRef.current
    if (!bar) return

    let rafId = 0

    const update = () => {
      rafId = 0
      const scrollTop = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0
      bar.style.transform = `scaleX(${progress})`
    }

    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [reduced])

  if (reduced) return null

  return (
    <div
      ref={barRef}
      className="scroll-progress"
      style={{ transform: 'scaleX(0)' }}
      aria-hidden="true"
    />
  )
}
