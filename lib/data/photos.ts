// Every photograph on the site. Replace `src` with your own files in /public/images.
// Images are rendered in greyscale via CSS, so originals may stay in colour.
// `position` maps to CSS object-position for fine-tuning the crop.
export type Photo = {
  src: string
  alt: string
  // Serve pre-optimized photographs without a second lossy encode.
  unoptimized?: boolean
  position?: string
  tabletPosition?: string
  // Optional crop, independent of the hover zoom.
  zoom?: number
}

export const photos = {
  heroPrimary: {
    src: '/images/ishan-oboe.jpg',
    alt: 'Ishan A. Ghosh holding an oboe on a wooded path',
    position: '0% 66%',
    tabletPosition: '0% clamp(100%, 24% - 14vw, 0%)',
    zoom: 1.2,
  },
  heroSecondary: {
    src: '/images/blair-arch.jpg',
    alt: 'Blair Arch at Princeton University',
    position: '50% 40%',
  },
  aboutDetail: {
    src: '/images/courtyard.jpg',
    alt: 'Looking up at rows of windows curving around a sunlit courtyard',
    position: '50% 50%',
    unoptimized: true,
  },
  musicOboe: {
    src: '/images/oboe-score.png',
    alt: 'Close-up of an oboe’s silver keys resting on sheet music',
    position: '50% 55%',
    unoptimized: true,
  },
  miscStack: [
    {
      src: '/images/euro-street.png',
      alt: 'A narrow European cobblestone street',
      position: '50% 50%',
    },
    {
      src: '/images/bicycle.png',
      alt: 'A vintage bicycle against a stone wall',
      position: '50% 50%',
    },
    {
      src: '/images/gothic-hall.png',
      alt: 'A Gothic stone tower',
      position: '62% 50%',
    },
  ],
} satisfies Record<string, Photo | Photo[]>
