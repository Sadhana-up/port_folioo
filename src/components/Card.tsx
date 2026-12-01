import { type ReactNode } from 'react'

export interface CardProps {
  children: ReactNode
  className?: string
}

export function Card({ children, className }: CardProps) {
  const classes = ['card']
  if (className) classes.push(className)
  return <div className={classes.join(' ')}>{children}</div>
}