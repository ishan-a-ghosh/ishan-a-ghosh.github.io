'use client'

import { motion } from 'motion/react'
import { useRef } from 'react'
import { AnimatedHeading } from '@/components/editorial/animated-heading'
import { useArrival } from '@/components/editorial/page-transition'
import { photos } from '@/lib/data/photos'
import { EASE_SECONDARY } from '@/lib/motion'
import { PhotoStack } from './photo-stack'

export function MiscellanyCanvas() {
  const { delay } = useArrival()
  const boundsRef = useRef<HTMLDivElement>(null)

  return (
    <section
      aria-labelledby="miscellany-heading"
      className="relative h-[max(100svh,620px)] overflow-clip bg-ivory text-ivory"
    >
      {/* Green field: right 70% on desktop, upper 70% on mobile */}
      <div
        data-field=""
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[70%] bg-forest md:bottom-0 md:left-[30%] md:h-auto"
      />

      <div className="absolute left-[5vw] top-[calc(var(--nav-h)+5svh)] md:left-[33vw] md:top-[calc(var(--nav-h)+7svh)]">
        <AnimatedHeading
          as="h1"
          id="miscellany-heading"
          lines={['Miscellany']}
          delay={delay + 0.08}
          className="display text-[22vw] md:text-[min(15.1vw,25svh)]"
        />
        <motion.p
          data-reveal=""
          className="mt-4 font-serif text-[clamp(26px,3vw,50px)] italic md:mt-7 md:text-right"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: EASE_SECONDARY, delay: delay + 0.44 }}
        >
          Coming soon.
        </motion.p>
      </div>

      <div
        ref={boundsRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2%] top-[calc(var(--nav-h)+2%)]"
      />
      <div className="absolute left-1/2 top-[70%] z-[2] -translate-x-1/2 -translate-y-1/2 md:left-[28%] md:top-[67%]">
        <PhotoStack photos={photos.miscStack} boundsRef={boundsRef} delay={delay} />
      </div>
    </section>
  )
}
