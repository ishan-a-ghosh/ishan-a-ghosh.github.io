'use client'

import { motion } from 'motion/react'
import { EASE_PRIMARY } from '@/lib/motion'
import { cn } from '@/lib/utils'

type EditorialRuleProps = {
  className?: string
  delay?: number
  trigger?: 'mount' | 'view'
}

// A 1px hairline that draws itself from the left.
export function EditorialRule({ className, delay = 0, trigger = 'view' }: EditorialRuleProps) {
  const play =
    trigger === 'view'
      ? { whileInView: { scaleX: 1 }, viewport: { once: true, amount: 0 } }
      : { animate: { scaleX: 1 } }
  return (
    <motion.div
      data-reveal=""
      aria-hidden="true"
      className={cn('h-px w-full origin-left bg-current', className)}
      initial={{ scaleX: 0 }}
      {...play}
      transition={{ duration: 0.64, ease: EASE_PRIMARY, delay }}
    />
  )
}
