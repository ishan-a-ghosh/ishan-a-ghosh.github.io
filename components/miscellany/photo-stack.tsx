'use client'

import Image from 'next/image'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { useRef, useState, type PointerEvent, type RefObject } from 'react'
import type { Photo } from '@/lib/data/photos'
import { EASE_SECONDARY } from '@/lib/motion'

const REST = [
  { rotate: -11, x: '-13%', y: '1%' },
  { rotate: -1, x: '0%', y: '-6%' },
  { rotate: 9, x: '12%', y: '4%' },
]
const FANNED = [
  { rotate: -16, x: '-45%', y: '5%' },
  { rotate: -2, x: '0%', y: '-11%' },
  { rotate: 15, x: '45%', y: '5%' },
]

type PhotoStackProps = {
  photos: Photo[]
  boundsRef: RefObject<HTMLDivElement | null>
  delay?: number
}

export function PhotoStack({ photos, boundsRef, delay = 0 }: PhotoStackProps) {
  const moved = useRef(false)
  const [pinned, setPinned] = useState(false)
  const [hovered, setHovered] = useState(false)
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 116, damping: 22 })
  const sy = useSpring(py, { stiffness: 116, damping: 22 })

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (reduce || event.pointerType !== 'mouse' || event.buttons) return
    const r = event.currentTarget.getBoundingClientRect()
    px.set((event.clientX - r.left) / r.width - 0.5)
    py.set((event.clientY - r.top) / r.height - 0.5)
  }

  const resetPointer = () => {
    setHovered(false)
    px.set(0)
    py.set(0)
  }

  const cards = photos.slice(0, REST.length)
  return (
    <motion.button
      type="button"
      aria-label="Fan out photographs"
      aria-pressed={pinned}
      className="photo-stack relative block aspect-[4/5] w-[min(42vw,26svh)] outline-ink md:w-[min(23vw,33svh)]"
      onPointerDownCapture={() => {
        moved.current = false
      }}
      onClick={(event) => {
        if (!event.detail || !moved.current) setPinned(!pinned)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setPinned(false)
          setHovered(false)
        }
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={resetPointer}
      onPointerMove={onPointerMove}
    >
      {cards.map((photo, i) => (
        <StackCard
          key={photo.src + i}
          photo={photo}
          index={i}
          fanned={pinned || hovered}
          sx={sx}
          sy={sy}
          draggable={i === cards.length - 1}
          onDragStart={() => {
            moved.current = true
          }}
          onDragEnd={resetPointer}
          boundsRef={boundsRef}
          delay={delay}
        />
      ))}
    </motion.button>
  )
}

type StackCardProps = Omit<PhotoStackProps, 'photos'> & {
  photo: Photo
  index: number
  fanned: boolean
  sx: MotionValue<number>
  sy: MotionValue<number>
  onDragStart: () => void
  onDragEnd: () => void
  draggable: boolean
  delay: number
}

function StackCard({
  photo,
  index,
  fanned,
  sx,
  sy,
  draggable,
  onDragStart,
  onDragEnd,
  boundsRef,
  delay,
}: StackCardProps) {
  const reduce = useReducedMotion()
  const [limits, setLimits] = useState({ top: 0, right: 0, bottom: 0, left: 0 })

  // Motion caches ref constraints before the photos fan out. Measure the
  // rotated photograph at pickup, including room for its slight enlargement.
  function measureDrag(event: PointerEvent<HTMLSpanElement>) {
    const area = boundsRef.current?.getBoundingClientRect()
    const photo = event.currentTarget.querySelector('img')?.getBoundingClientRect()
    if (!area || !photo) return
    const room = photo.height * 0.04
    setLimits({
      left: Math.min(0, area.left - photo.left + room),
      top: Math.min(0, area.top - photo.top + room),
      right: Math.max(0, area.right - photo.right - room),
      bottom: Math.max(0, area.bottom - photo.bottom - room),
    })
  }

  const depth = (index + 1) * 6
  const x = useTransform(sx, (v) => v * depth)
  const y = useTransform(sy, (v) => v * depth)
  const pose = (fanned ? FANNED : REST)[index]

  return (
    <motion.span
      data-reveal=""
      className="absolute inset-0"
      initial={{ opacity: 0, y: 95 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.64, ease: EASE_SECONDARY, delay: delay + 0.17 + index * 0.09 }}
    >
      <motion.span
        className="absolute inset-0"
        initial={false}
        animate={{ x: pose.x, y: pose.y }}
        transition={{ type: 'spring', stiffness: 230, damping: 28 }}
      >
        <motion.span
          className={
            draggable ? 'absolute inset-0 cursor-grab touch-none active:cursor-grabbing' : 'absolute inset-0'
          }
          drag={draggable}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
          onPointerDownCapture={draggable ? measureDrag : undefined}
          dragConstraints={limits}
          dragSnapToOrigin
          dragElastic={0}
          dragMomentum={false}
          dragTransition={{ bounceStiffness: 360, bounceDamping: 31 }}
          whileDrag={reduce ? undefined : { scale: 1.03 }}
        >
          <motion.span
            className="absolute inset-0 overflow-hidden"
            style={{ x, y }}
            initial={false}
            animate={{ rotate: pose.rotate }}
            transition={{ type: 'spring', stiffness: 230, damping: 28 }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 768px) 42vw, 94vw"
              loading="eager"
              draggable={false}
              className="pointer-events-none select-none object-cover grayscale"
              style={{ objectPosition: photo.position }}
            />
          </motion.span>
        </motion.span>
      </motion.span>
    </motion.span>
  )
}
