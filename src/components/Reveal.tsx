import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode, CSSProperties } from 'react'

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
  style?: CSSProperties
  as?: keyof typeof motion
}

const easing = [0.16, 1, 0.3, 1] as const

/**
 * Fade-in + rise + unblur reveal triggered once on viewport entry.
 * Respects prefers-reduced-motion by rendering children instantly.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  style,
  as = 'div',
}: RevealProps) {
  const reduced = useReducedMotion() ?? false

  if (reduced) {
    const Tag = as as keyof JSX.IntrinsicElements
    return (
      <Tag className={className} style={style}>
        {children}
      </Tag>
    )
  }

  const Component = motion[as] as typeof motion.div

  return (
    <Component
      className={className}
      style={style}
      initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: easing }}
    >
      {children}
    </Component>
  )
}

type RevealGroupProps = {
  children: ReactNode
  stagger?: number
  className?: string
  style?: CSSProperties
}

/**
 * Wraps children so each `<Reveal>` inside gets an incremental delay.
 * Children that are not `<Reveal>` render as-is.
 */
export function RevealGroup({
  children,
  stagger = 0.08,
  className,
  style,
}: RevealGroupProps) {
  const reduced = useReducedMotion() ?? false

  if (reduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ staggerChildren: stagger }}
    >
      {children}
    </motion.div>
  )
}

/**
 * A single child inside a <RevealGroup>. Animated via variant propagation.
 */
export function RevealItem({
  children,
  className,
  style,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
}) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
        visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
      }}
      transition={{ duration: 0.8, ease: easing }}
    >
      {children}
    </motion.div>
  )
}
