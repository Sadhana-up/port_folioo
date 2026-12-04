import { Fragment } from 'react'
import { motion } from 'framer-motion'

export default function WordReveal({
  text,
  className,
  stagger = 0.07,
}: {
  text: string
  className?: string
  stagger?: number
}) {
  return (
    <motion.span
      className={className}
      style={{ display: 'inline-block' }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {text.split(' ').map((w, i, words) => (
        <Fragment key={i}>
          <span
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'top',
              marginRight: '0.25em',
            }}
          >
            <motion.span
              style={{ display: 'inline-block' }}
              variants={{ hidden: { y: '110%' }, show: { y: 0 } }}
              transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? <wbr /> : null}
        </Fragment>
      ))}
    </motion.span>
  )
}
