'use client'

import { ArrowDown } from 'lucide-react'
import { motion } from 'motion/react'
import { AnimatedHeading } from '@/components/editorial/animated-heading'
import { ImageReveal } from '@/components/editorial/image-reveal'
import { useArrival } from '@/components/editorial/page-transition'
import { photos } from '@/lib/data/photos'
import { musicBio, recordings } from '@/lib/data/recordings'
import { EASE_SECONDARY } from '@/lib/motion'
import { RecordingAccordion } from './recording-accordion'

export function MusicProgramme() {
  const { delay } = useArrival()

  return (
    <div className="relative bg-ivory text-ink md:flex">
      {/* Left green column; its contents stay put while the programme scrolls */}
      <div
        data-field=""
        className="relative z-[2] bg-forest text-ivory md:w-[42vw] md:shrink-0"
      >
        <div className="relative flex flex-col gap-7 md:sticky md:top-0 md:min-h-svh md:gap-[max(24px,3.5svh)] md:pb-[4.5svh]">
          <div className="px-[5vw] pt-[calc(var(--nav-h)+3svh)] md:px-[3vw] md:pt-[calc(var(--nav-h)+4svh)]">
            <AnimatedHeading
              as="h1"
              lines={['Music']}
              delay={delay + 0.08}
              className="display text-[min(39vw,20svh)] md:text-[min(17.6vw,25svh)]"
            />
            <motion.div
              data-reveal=""
              className="mt-3 font-serif text-[18px] leading-[1.4] text-pretty md:mt-[max(20px,2vw)] md:pl-[0.5vw] md:text-[clamp(16px,1.28vw,24px)]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SECONDARY, delay: delay + 0.24 }}
            >
              <a href="#recordings" className="mb-3 inline-flex min-h-11 items-center gap-1 italic underline underline-offset-4 md:hidden">
                Jump to recordings <ArrowDown aria-hidden="true" size={17} strokeWidth={1.5} />
              </a>
              <div className="space-y-4">
                {musicBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </motion.div>
          </div>
          <ImageReveal
            photo={photos.musicOboe}
            className="-mb-[12vw] ml-[22vw] aspect-[7/5] w-[70vw] md:mb-0 md:ml-[9vw] md:aspect-auto md:min-h-[clamp(160px,13vw,300px)] md:w-[40vw] md:flex-1"
            sizes="(min-width: 768px) 40vw, 70vw"
            trigger="mount"
            from="bottom"
            delay={delay + 0.24}
            preload
          />
        </div>
      </div>

      <section
        id="recordings"
        tabIndex={-1}
        aria-label="Recordings"
        className="relative min-w-0 flex-1 px-[5vw] pb-14 pt-[calc(12vw+3rem)] focus:outline-none md:pb-[5vw] md:pl-[10vw] md:pr-[4vw] md:pt-[calc(var(--nav-h)+5svh)]"
      >
        <motion.p
          data-reveal=""
          className="mb-4 flex items-baseline justify-between font-serif text-[19px] italic md:text-[21px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.64, ease: EASE_SECONDARY, delay: delay + 0.24 }}
        >
          <span>Programme</span>
          <span>{`(${recordings.length})`}</span>
        </motion.p>
        <RecordingAccordion recordings={recordings} delay={delay} />
      </section>
    </div>
  )
}
