'use client'

import { motion } from 'motion/react'
import { AnimatedHeading } from '@/components/editorial/animated-heading'
import { EditorialRule } from '@/components/editorial/editorial-rule'
import { ImageReveal } from '@/components/editorial/image-reveal'
import { photos } from '@/lib/data/photos'
import { biography } from '@/lib/data/site'
import { EASE_SECONDARY } from '@/lib/motion'

const rise = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_SECONDARY } },
}

export function Biography() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-ivory text-ink focus:outline-none"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-[14%] right-0 top-0 hidden w-[14vw] bg-forest md:block"
      />

      <div className="relative grid gap-8 px-[6vw] py-16 md:grid-cols-12 md:gap-x-[2vw] md:py-28 md:pl-[3vw] md:pr-[18vw]">
        <div className="md:col-span-5">
          <EditorialRule />
          <AnimatedHeading
            as="h2"
            id="about-heading"
            lines={['About me.']}
            trigger="view"
            className="display mt-8 text-[18vw] md:text-[8.15vw]"
          />
          <ImageReveal
            photo={photos.aboutDetail}
            className="mt-14 hidden aspect-[4/5] w-[62%] md:block"
            sizes="55vw"
            from="bottom"
          />
        </div>

        <motion.div
          className="flex max-w-[62ch] flex-col gap-7 md:col-span-6 md:col-start-7 md:pt-10"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.06 }}
        >
          <motion.p
            data-reveal=""
            variants={rise}
            className="text-pretty font-serif text-[clamp(25px,2.2vw,36px)] leading-[1.28]"
          >
            {biography.lead}
          </motion.p>
          {biography.paragraphs.map((p) => (
            <motion.p
              key={p}
              data-reveal=""
              variants={rise}
              className="text-pretty text-[19px] leading-[1.6] md:text-[20px]"
            >
              {p.split(/\*([^*]+)\*/g).map((part, index) =>
                index % 2 === 1 ? <em key={index}>{part}</em> : part,
              )}
            </motion.p>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
