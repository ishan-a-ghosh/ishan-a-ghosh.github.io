import type { Metadata } from 'next'
import { ProjectsSpread } from '@/components/projects/projects-spread'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Selected projects in economics, statistics, and machine learning.',
}

export default function ProjectsPage() {
  return <ProjectsSpread />
}
