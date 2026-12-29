'use client'

import { Fragment } from 'react'
import { AnimatedHeading } from '@/components/editorial/animated-heading'
import { EditorialRule } from '@/components/editorial/editorial-rule'
import { useArrival } from '@/components/editorial/page-transition'
import { projects } from '@/lib/data/projects'
import { ProjectEntry } from './project-entry'

export function ProjectsSpread() {
  const { delay } = useArrival()

  return (
    <div className="projects relative bg-ivory text-ink">
      {/* Inverted-L green field: header band + right-hand margin */}
      <div
        data-field=""
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-(--projects-band) bg-forest"
      />
      <div
        data-field=""
        aria-hidden="true"
        className="absolute bottom-0 right-0 top-0 hidden w-[13.6vw] bg-forest md:block"
      />

      <div className="relative h-(--projects-band)">
        <AnimatedHeading
          as="h1"
          lines={['Projects']}
          delay={delay + 0.08}
          className="display absolute bottom-[calc(var(--title-size)*0.069)] left-[5vw] md:left-[2.2vw] z-[3] text-(length:--title-size) text-ivory"
          lineClassName="pb-[0.32em] -mb-[0.32em]"
        />
      </div>

      <div className="relative z-[1] -mt-[4vw] px-[5vw] pb-16 md:-mt-[1.5vw] md:mr-[13.6vw] md:pb-[4vw] md:pl-[2.1vw] md:pr-[1.3vw]">
        {projects.map((project, i) => (
          <Fragment key={project.title}>
            {i > 0 && (
              <EditorialRule className="my-9 md:mt-[1.75vw] md:mb-[1.47vw] md:w-[calc(100%+1.3vw)]" />
            )}
            <ProjectEntry project={project} index={i} delay={i === 0 ? delay + 0.11 : 0} />
          </Fragment>
        ))}
      </div>
    </div>
  )
}
