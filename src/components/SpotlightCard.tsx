import { type ReactNode, useEffect, useRef } from 'react'
import { Card } from './Card'

export interface SpotlightCardProps {
  children: ReactNode
  className?: string
}

const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0

export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    if (isTouchDevice) return

    const element = cardRef.current
    if (!element) return

    let currentX = 0
    let currentY = 0
    let targetX = 0
    let targetY = 0

    const update = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      targetX = x
      targetY = y
    }

    const throttledUpdate = (_time: number) => {
      currentX += (targetX - currentX) * 0.15
      currentY += (targetY - currentY) * 0.15
      element.style.setProperty('--mx', `${currentX}px`)
      element.style.setProperty('--my', `${currentY}px`)
      rafRef.current = requestAnimationFrame(throttledUpdate)
    }

    element.addEventListener('pointermove', update)
    throttledUpdate(0)

    return () => {
      element.removeEventListener('pointermove', update)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const classes = ['spotlight-card', 'card', className || ''].filter(Boolean).join(' ')
  return <Card className={classes}>{children}</Card>
}