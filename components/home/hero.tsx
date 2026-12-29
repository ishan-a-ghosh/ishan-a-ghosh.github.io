'use client'

import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { ImageReveal } from '@/components/editorial/image-reveal'
import { useArrival } from '@/components/editorial/page-transition'
import { photos } from '@/lib/data/photos'
import { siteConfig } from '@/lib/data/site'
import { EASE_PRIMARY, EASE_SECONDARY } from '@/lib/motion'

const INTRO_KEY = 'iag-intro-played'

export function Hero() {
  const { via, delay } = useArrival()
  const reduce = useReducedMotion()
  const [full] = useState(() => {
    try {
      return !via && typeof window !== 'undefined' && !sessionStorage.getItem(INTRO_KEY)
    } catch {
      return false
    }
  })
  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      // A blocked storage API shouldn't prevent the cover from rendering.
    }
  }, [])
  const t = (seconds: number) => delay + seconds * (full ? 0.8 : 0.28)

  const scrollToAbout = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const about = document.getElementById('about')
    about?.focus({ preventScroll: true })
    about?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section
      aria-label="Introduction"
      className="cover relative overflow-hidden bg-ivory"
    >
      {/* Green field: right 60% on desktop, lower 54% on mobile */}
      <motion.div
        data-field=""
        data-reveal=""
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 top-[46%] bg-forest md:left-(--cover-split) md:top-0"
        initial={via ? false : { clipPath: 'inset(0% 0% 0% 100%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: full ? 0.54 : 0.26, ease: EASE_PRIMARY, delay: t(0) }}
      />

      {/* Primary photograph */}
      <div className="cover-portrait absolute z-[1]">
        <ImageReveal
          photo={photos.heroPrimary}
          className="size-full"
          sizes="(min-width: 768px) 56vw, 95vw"
          preload
          zoomOnHover
          trigger="mount"
          from="left"
          delay={t(0.3)}
          duration={full ? 0.74 : 0.52}
        />
      </div>

      {/* Secondary architectural photograph */}
      <div className="cover-hall absolute z-[2]">
        <ImageReveal
          photo={photos.heroSecondary}
          className="size-full"
          sizes="(min-width: 768px) 42vw, 90vw"
          trigger="mount"
          from="bottom"
          delay={t(0.68)}
          duration={full ? 0.61 : 0.42}
        />
      </div>

      {/* Name layered over the photograph */}
      <h1 className="display cover-name absolute z-[3] w-max text-ink">
        <span className="sr-only">{siteConfig.name}</span>
        <span aria-hidden="true" className="block">
          {siteConfig.nameLines.map((line, i) => (
            <span key={line} className="cover-line">
              <motion.span
                data-reveal=""
                className="block whitespace-nowrap"
                initial={{ y: '115%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: full ? 0.7 : 0.52,
                  ease: EASE_PRIMARY,
                  delay: t(0.46 + i * 0.125),
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </span>
      </h1>

      {/* Subtitle */}
      <div className="cover-subtitle absolute z-[3] whitespace-nowrap text-ivory md:text-ink">
        <motion.div
          data-reveal=""
          aria-hidden="true"
          className="h-px w-full origin-left bg-current"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, ease: EASE_PRIMARY, delay: t(0.9) }}
        />
        <motion.p
          data-reveal=""
          className="pt-[0.39em] font-serif italic leading-[1.16]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.46, ease: EASE_SECONDARY, delay: t(1.03) }}
        >
          {siteConfig.disciplines.join(' · ')}
        </motion.p>
      </div>

      {/* Bottom rule, split across the fields */}
      <motion.div
        data-reveal=""
        aria-hidden="true"
        className="absolute inset-x-[3vw] bottom-[4%] z-[3] h-px origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.54, ease: EASE_PRIMARY, delay: t(0.93) }}
      >
        <span className="absolute inset-0 bg-ivory md:left-[37.45vw]" />
        <span className="absolute inset-y-0 left-0 hidden w-[37.45vw] bg-ink md:block" />
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        data-reveal=""
        type="button"
        onClick={scrollToAbout}
        aria-label="Scroll to the biography"
        className="absolute bottom-[5%] left-1/2 z-[3] -ml-6 grid size-12 place-items-center text-ivory"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, ease: EASE_SECONDARY, delay: t(1.23) }}
      >
        <motion.span
          className="block"
          animate={reduce || !full ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 0.6, ease: 'easeInOut', delay: t(2) }}
        >
          <svg aria-hidden="true" width="32" height="17" viewBox="0 0 32 17" fill="none">
            <path d="m1 2 15 12L31 2" stroke="currentColor" strokeWidth="2" />
          </svg>
        </motion.span>
      </motion.button>
    </section>
  )
}
