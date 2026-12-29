'use client'

import Image from 'next/image'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef, type CSSProperties } from 'react'
import type { Photo } from '@/lib/data/photos'
import { EASE_PRIMARY, EASE_SECONDARY } from '@/lib/motion'
import { cn } from '@/lib/utils'

const hidden = {
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
  bottom: 'inset(100% 0% 0% 0%)',
  top: 'inset(0% 0% 100% 0%)',
}

type ImageRevealProps = {
  photo: Photo
  className?: string
  sizes?: string
  preload?: boolean
  from?: keyof typeof hidden
  delay?: number
  duration?: number
  trigger?: 'mount' | 'view'
  zoomOnHover?: boolean
}

export function ImageReveal({
  photo,
  className,
  sizes = '50vw',
  preload,
  from = 'left',
  delay = 0,
  duration = 0.72,
  trigger = 'view',
  zoomOnHover = false,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  // Observe a stationary frame. A fully clipped image may have no intersection.
  const visible = useInView(ref, { once: true, amount: 0.12 })
  const reduce = useReducedMotion()
  const shown = trigger === 'mount' || visible || reduce

  return (
    <div ref={ref} className={cn('group relative overflow-hidden', className)}>
      <motion.div
        data-reveal=""
        className="absolute inset-0 overflow-hidden bg-ivory-dark"
        initial={{ clipPath: hidden[from] }}
        animate={shown ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={{ duration, ease: EASE_PRIMARY, delay }}
      >
        <motion.div
          data-reveal=""
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={shown ? { scale: 1 } : undefined}
          transition={{ duration: duration + 0.2, ease: EASE_SECONDARY, delay }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            unoptimized={photo.unoptimized}
            fill
            sizes={sizes}
            preload={preload}
            loading={preload ? undefined : trigger === 'mount' ? 'eager' : 'lazy'}
            draggable={false}
            className={cn(
              'object-cover [object-position:var(--position)] [transform-origin:var(--position)] [transform:scale(var(--zoom,1))] grayscale',
              zoomOnHover && 'transition-transform duration-550 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.05]',
            )}
            style={
              {
                '--position': photo.position ?? '50% 50%',
                '--tablet-position': photo.tabletPosition,
                '--zoom': photo.zoom,
              } as CSSProperties
            }
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
