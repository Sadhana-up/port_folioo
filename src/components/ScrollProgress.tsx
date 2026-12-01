import { motion, useScroll, useReducedMotion } from 'motion/react'

/**
 * Thin accent-colored bar at the very top of the page.
 * scaleX is driven by page scroll progress. Hidden under reduced motion.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduced = useReducedMotion() ?? false

  if (reduced) return null

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
    />
  )
}
