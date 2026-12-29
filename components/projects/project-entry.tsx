'use client'

import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { ArrowLink } from '@/components/editorial/arrow-link'
import { ImageReveal } from '@/components/editorial/image-reveal'
import type { Project } from '@/lib/data/projects'
import { EASE_SECONDARY } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { ProjectPhotoLink } from './project-photo-link'

const rise = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_SECONDARY } },
}

type ProjectEntryProps = {
  project: Project
  index: number
  delay?: number
}

export function ProjectEntry({ project, index, delay = 0 }: ProjectEntryProps) {
  const first = index === 0
  const compact = project.compact
  const reversed = index % 2 === 1
  const number = String(index + 1).padStart(2, '0')
  const headingId = `project-${index + 1}`
  const links = (project.links ?? []).filter((link) => link.href || link.comingSoon)
  const primary = links.find((link) => link.primary && link.href && link.href !== '#')
  const meta = [project.year, project.category].filter(Boolean).join(' · ')
  const trigger = first ? 'mount' : 'view'
  const play =
    trigger === 'view'
      ? { whileInView: 'shown', viewport: { once: true, amount: 0.09 } }
      : { animate: 'shown' }

  const frame = cn(
    'project-photo relative block aspect-[16/10] w-full md:aspect-[2.48/1]',
    compact && !reversed && 'md:aspect-[2.11/1]',
  )
  const photo = (
    <ImageReveal
      photo={project.image}
      className={primary ? 'size-full' : frame}
      sizes={primary ? '(min-width: 768px) 45vw, 90vw' : '(min-width: 768px) 73vw, 150vw'}
      from={reversed ? 'right' : 'left'}
      trigger={trigger}
      delay={delay}
      preload={first}
    />
  )
  const title = (
    <span
      className={cn(
        'display relative inline-block max-w-full text-balance lining-nums transition-transform duration-200 motion-safe:group-hover/title:translate-x-1',
        compact
          ? 'whitespace-pre-line text-[9.6vw] leading-[0.94] md:text-[3.92vw]'
          : 'text-[10.6vw] leading-[0.98] md:text-[4.76vw]',
        compact && reversed && 'md:text-[3.68vw]',
      )}
    >
      {number} <span className="font-serif mx-[0.03em] text-[0.74em] font-medium italic">/</span>{' '}
      {compact ? project.title.replace(': ', ':\n') : project.title}
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.3}
        className="absolute top-1/2 right-full hidden size-[0.4em] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-[opacity,translate] duration-200 motion-safe:group-hover/title:-translate-x-1/4 motion-safe:group-hover/title:opacity-100 md:block"
      />
    </span>
  )

  return (
    <article
      aria-labelledby={headingId}
      className={cn(
        'grid items-center gap-5 md:gap-[2.5vw]',
        reversed ? 'md:grid-cols-[minmax(0,1fr)_45vw]' : 'md:grid-cols-[43.8vw_minmax(0,1fr)]',
      )}
    >
      <div className={cn('relative z-[2]', first && 'md:self-start', reversed && 'md:order-2')}>
        {primary ? (
          <ProjectPhotoLink
            href={primary.href}
            label={primary.label}
            title={project.title}
            className={frame}
            preview={project.preview}
          >
            {photo}
          </ProjectPhotoLink>
        ) : (
          photo
        )}
      </div>

      <motion.div
        className={cn(
          'min-w-0 [overflow-wrap:anywhere]',
          first && 'md:pt-[1.8vw]',
          reversed && 'md:order-1 md:pl-[0.35vw]',
        )}
        initial="hidden"
        {...play}
        transition={{ staggerChildren: 0.05, delayChildren: delay + 0.12 }}
      >
        <motion.h2 data-reveal="" variants={rise} id={headingId} className="group/title">
          {primary ? (
            <a className="block" href={primary.href} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
          ) : (
            title
          )}
        </motion.h2>
        <motion.p
          data-reveal=""
          variants={rise}
          className="project-copy mt-3 text-pretty font-serif md:pl-[0.4vw]"
        >
          {project.description}
        </motion.p>
        {meta && (
          <motion.p data-reveal="" variants={rise} className="mt-3 text-[16px] leading-relaxed md:pl-[0.4vw]">
            {meta}
          </motion.p>
        )}
        {links.length > 0 && (
          <motion.ul
            data-reveal=""
            variants={rise}
            className={cn(
              'project-links mt-5 flex flex-wrap gap-y-3 md:pl-[0.4vw]',
              compact ? 'gap-x-[3.2vw] md:mt-[0.86vw] md:gap-x-[1.2vw] lg:gap-x-[1.5vw]' : 'gap-x-[6vw] md:mt-[1.34vw] md:gap-x-[3vw]',
              compact && reversed && 'md:mt-[0.72vw]',
            )}
          >
            {links.map((link) => (
              <li key={link.label} className={compact ? 'flex' : undefined}>
                <ArrowLink
                  href={link.href}
                  label={link.label}
                  external={link.href.endsWith('.pdf') || undefined}
                  disabledTitle={link.comingSoon ? 'Coming soon' : undefined}
                  className={cn(
                    compact
                      ? 'text-[clamp(14px,4.54vw,20px)] leading-none md:text-[clamp(14.4px,1.875vw,16px)] lg:text-[1.58vw]'
                      : 'text-[5.2vw] md:text-[max(17px,1.87vw)]',
                    !link.href && link.comingSoon && 'cursor-default opacity-60',
                  )}
                />
              </li>
            ))}
          </motion.ul>
        )}
      </motion.div>
    </article>
  )
}
