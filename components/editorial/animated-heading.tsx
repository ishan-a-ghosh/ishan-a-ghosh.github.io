'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { EASE_PRIMARY } from '@/lib/motion'
import { cn } from '@/lib/utils'

type AnimatedHeadingProps = {
  as?: 'h1' | 'h2' | 'p'
  id?: string
  lines: string[]
  className?: string
  lineClassName?: string
  delay?: number
  stagger?: number
  trigger?: 'mount' | 'view'
}

// Each line rises from behind an invisible clipping mask.
export function AnimatedHeading({
  as: Tag = 'h2',
  id,
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.1,
  trigger = 'mount',
}: AnimatedHeadingProps) {
  const mask = useRef<HTMLSpanElement>(null)
  const visible = useInView(mask, { once: true, amount: 0.2 })

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{lines.join(' ')}</span>
      <span ref={mask} aria-hidden="true" className="block">
        {lines.map((line, i) => (
          <span
            key={line + i}
            className={cn(
              '-mx-[0.12em] -mt-[0.12em] -mb-[0.29em] block overflow-hidden px-[0.12em] pt-[0.12em] pb-[0.29em]',
              lineClassName,
            )}
          >
            <motion.span
              data-reveal=""
              className="block whitespace-nowrap"
              initial={{ y: '145%' }}
              animate={trigger === 'mount' || visible ? { y: '0%' } : undefined}
              transition={{ duration: 0.62, ease: EASE_PRIMARY, delay: delay + i * stagger }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  )
}
