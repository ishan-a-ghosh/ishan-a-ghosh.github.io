'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { useState } from 'react'
import { ArrowLink } from '@/components/editorial/arrow-link'
import { EditorialRule } from '@/components/editorial/editorial-rule'
import { photos } from '@/lib/data/photos'
import type { Recording } from '@/lib/data/recordings'
import { EASE_PRIMARY, EASE_SECONDARY } from '@/lib/motion'

export function RecordingAccordion({ recordings, delay = 0 }: { recordings: Recording[]; delay?: number }) {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <div>
      <EditorialRule trigger="mount" delay={delay + 0.24} />
      <ul>
        {recordings.map((recording, i) => (
          <motion.li
            data-reveal=""
            key={recording.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, ease: EASE_SECONDARY, delay: delay + 0.25 + i * 0.07 }}
          >
            <RecordingItem
              recording={recording}
              open={openId === recording.id}
              onToggle={() => setOpenId((id) => (id === recording.id ? null : recording.id))}
            />
            <EditorialRule className="opacity-90" />
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

function RecordingItem({
  recording,
  open,
  onToggle,
}: {
  recording: Recording
  open: boolean
  onToggle: () => void
}) {
  const buttonId = `${recording.id}-trigger`
  const panelId = `${recording.id}-panel`

  return (
    <>
      <h2>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group @container grid w-full grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-1.5 py-6 text-left [overflow-wrap:anywhere] md:py-[1.65vw] xl:grid-cols-[minmax(0,1fr)_auto_auto] xl:gap-x-[1.3vw]"
        >
          <span className="text-[16px] leading-snug xl:self-end">{recording.composer}</span>
          <span className="col-start-1 row-start-2 flex min-w-0 flex-col gap-1.5 xl:col-span-2">
            <span className="display text-balance text-[clamp(36px,3.85vw,76px)] leading-[1] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-1">
              {recording.title}
            </span>
            {recording.movement && (
              <span className="font-serif text-[19px] italic leading-snug">{recording.movement}</span>
            )}
            {(recording.ensemble || recording.conductor) && (
              <span className="mt-1 text-[16px] leading-snug">
                {recording.ensemble && <span className="block">{recording.ensemble}</span>}
                {recording.conductor && <span className="block">{recording.conductor}, conductor</span>}
              </span>
            )}
          </span>
          <span className="col-span-2 mt-1.5 flex flex-col gap-0.5 text-[clamp(0.7rem,3.65cqi,0.8125rem)] leading-snug @max-[320px]:tracking-[-0.035em] xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:mt-0 xl:text-right">
            <span>{recording.date}</span>
            <span className="text-pretty">
              {recording.venue && `${recording.venue}, `}
              <span className="whitespace-nowrap">{recording.location}</span>
            </span>
          </span>
          <span aria-hidden="true" className="relative col-start-2 row-span-2 row-start-1 mt-3 block size-6 shrink-0 xl:col-start-3">
            <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
            <motion.span
              className="absolute inset-x-0 top-1/2 h-px bg-current"
              initial={false}
              animate={{ rotate: open ? 0 : 90 }}
              transition={{ duration: 0.38, ease: EASE_PRIMARY }}
            />
          </span>
        </button>
      </h2>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!open}
        inert={!open}
        className="grid transition-[grid-template-rows,opacity] duration-380 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}
      >
        <div className="overflow-hidden">
          <div className="pb-8">
            {recording.embed?.type === 'link' ? (
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
                <span className="text-[16px]">{recording.embed.source}</span>
                <ArrowLink href={recording.embed.href} label="Watch on YouTube" className="text-[20px]" />
              </div>
            ) : open ? (
              <RecordingPlayer recording={recording} />
            ) : (
              // Reserve the poster height during the exit, without leaving a player running.
              <div className="aspect-video" />
            )}
          </div>
        </div>
      </div>
    </>
  )
}

function RecordingPlayer({ recording }: { recording: Recording }) {
  const [playing, setPlaying] = useState(false)
  const embed = recording.embed
  const youtubeId = embed?.type === 'youtube' ? embed.videoId : ''
  const audioSrc = embed?.type === 'audio' ? embed.src : ''
  const poster =
    recording.thumbnail ??
    (youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : photos.musicOboe.src)

  if (playing && youtubeId) {
    return (
      <div className="relative aspect-video w-full bg-ink">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={`${recording.composer}: ${recording.title}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="group relative aspect-video w-full overflow-hidden bg-ink">
        <Image
          src={poster}
          alt=""
          fill
          sizes="(min-width: 768px) 46vw, 94vw"
          className="object-cover grayscale transition-transform duration-550 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.05]"
        />
        {youtubeId && (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${recording.title}`}
            className="absolute inset-0 grid place-items-center bg-black/20 text-ivory focus-visible:-outline-offset-4"
          >
            <span className="block size-0 border-y-[15px] border-l-[24px] border-y-transparent border-l-ivory" />
          </button>
        )}
        {!youtubeId && !audioSrc && (
          <p className="absolute inset-0 grid place-items-center bg-black/55 font-serif text-[21px] italic text-ivory">
            Recording forthcoming.
          </p>
        )}
      </div>
      {audioSrc && (
        <audio controls preload="metadata" aria-label={`${recording.composer}, ${recording.title}`} src={audioSrc} className="w-full" />
      )}
    </div>
  )
}
