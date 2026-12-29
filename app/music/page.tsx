import type { Metadata } from 'next'
import { MusicProgramme } from '@/components/music/music-programme'

export const metadata: Metadata = {
  title: 'Music',
  description: 'Oboe recordings and performances.',
}

export default function MusicPage() {
  return <MusicProgramme />
}
