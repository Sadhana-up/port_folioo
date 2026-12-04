import { motion, type MotionStyle } from 'framer-motion'
import type { CSSProperties, ReactNode } from 'react'

type FadeUpProps = {
  children: ReactNode
  delay?: number
  className?: string
  style?: CSSProperties
  id?: string
  as?: 'div' | 'article'
  'aria-labelledby'?: string
}

export default function FadeUp({
  children,
  delay = 0,
  className,
  style,
  id,
  as = 'div',
  'aria-labelledby': ariaLabelledby,
}: FadeUpProps) {
  const Component = as === 'article' ? motion.article : motion.div

  return (
    <Component
      className={className}
      style={style as MotionStyle}
      id={id}
      aria-labelledby={ariaLabelledby}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </Component>
  )
}
