import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

let lenisInstance: Lenis | null = null

/** Returns the global Lenis instance (or null when reduced-motion is on). */
export function getLenis() {
  return lenisInstance
}

/**
 * Initialises Lenis smooth-scrolling once at the app root.
 * Disabled when the user prefers reduced motion.
 */
export function useSmoothScroll(reduced: boolean) {
  const raf = useRef(0)

  useEffect(() => {
    if (reduced) {
      lenisInstance = null
      return
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      autoRaf: false,
    })

    lenisInstance = lenis

    function update(time: number) {
      lenis.raf(time)
      raf.current = requestAnimationFrame(update)
    }

    raf.current = requestAnimationFrame(update)

    return () => {
      cancelAnimationFrame(raf.current)
      lenis.destroy()
      lenisInstance = null
    }
  }, [reduced])
}

/**
 * Smooth-scroll to an element by id using Lenis.
 * Falls back to native scrollIntoView when Lenis is off.
 */
export function scrollToId(id: string, reduced: boolean) {
  const lenis = getLenis()
  const el = document.getElementById(id)
  if (!el) return

  if (lenis) {
    lenis.scrollTo(el, { offset: 0 })
  } else {
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }
}
