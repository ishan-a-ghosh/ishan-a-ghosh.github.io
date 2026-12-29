import type { Metadata } from 'next'
import { MiscellanyCanvas } from '@/components/miscellany/miscellany-canvas'

export const metadata: Metadata = {
  title: 'Miscellany',
  description: 'Miscellany — coming soon.',
}

export default function MiscellanyPage() {
  return <MiscellanyCanvas />
}
