import Image from 'next/image'
import { useId, useState, type ReactNode } from 'react'
import type { Project } from '@/lib/data/projects'

type ProjectPhotoLinkProps = {
  href: string
  label: string
  title: string
  className: string
  preview?: Project['preview']
  children: ReactNode
}

export function ProjectPhotoLink({ href, label, title, className, preview, children }: ProjectPhotoLinkProps) {
  const [loaded, setLoaded] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const previewId = useId()

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title} ${label.toLowerCase()} in a new tab`}
        className={className}
      >
        {children}
        {preview && (
          <span
            id={previewId}
            data-visible={showPreview}
            className="project-wipe pointer-events-none absolute inset-0 overflow-hidden"
          >
            <Image
              src={preview.src}
              alt={preview.alt}
              fill
              unoptimized
              loading="eager"
              draggable={false}
              onLoad={() => setLoaded(true)}
              className="project-preview"
            />
          </span>
        )}
      </a>
      {preview && (
        <button
          type="button"
          aria-controls={previewId}
          aria-expanded={showPreview}
          aria-describedby={showPreview ? previewId : undefined}
          disabled={!loaded}
          className="project-toggle ml-auto min-h-11 text-[17px] italic underline underline-offset-4 disabled:invisible"
          onClick={() => setShowPreview((visible) => !visible)}
        >
          {showPreview ? 'Show photo' : preview.label}
          <span className="sr-only"> for {title}</span>
        </button>
      )}
    </>
  )
}
