import type { Photo } from './photos'

export type ProjectLink = {
  label: 'GitHub' | 'Live Demo' | 'Paper' | (string & {})
  // Leave href empty ('') to hide a link.
  href: string
  // Also link the photograph and title to this destination.
  primary?: boolean
  comingSoon?: boolean
}

export type Project = {
  title: string
  description: string
  compact?: boolean
  year?: string
  category?: string
  image: Photo
  preview?: { src: string; label: string; alt: string }
  links?: ProjectLink[]
}

export const projects: Project[] = [
  {
    title: 'Subway Pulse: MTA Demand Forecasting',
    compact: true,
    description:
      'I forecast hourly subway ridership across 426 New York City stations. My XGBoost model reduced RMSE by 72% compared with linear regression. The map shows the forecast for each station.',
    image: {
      src: '/images/subway-train.jpg',
      alt: 'A New York City subway train streaking past a platform under fluorescent lights',
      position: '50% 56%',
    },
    preview: {
      src: '/images/subway-pulse.webp',
      label: 'Show map',
      alt: 'New York subway station map and hourly ridership forecast for Times Square.',
    },
    links: [
      { label: 'Live Demo', href: 'https://subwaypulse.streamlit.app/', primary: true },
      { label: 'GitHub', href: 'https://github.com/ishan-a-ghosh/MTA-Demand-Forecasting' },
      { label: 'Project Overview', href: 'https://github.com/ishan-a-ghosh/MTA-Demand-Forecasting/blob/main/README.md' },
    ],
  },
  {
    title: 'EuroSAT: Land Cover Classification',
    compact: true,
    description:
      'Can a neural network distinguish a highway from a river in a satellite image? My team compared four classical machine learning models with a CNN I trained using ResNet-50. It achieved 93.5% average test accuracy, but highways and rivers remained its most frequently confused pair.',
    image: {
      src: '/images/moselle-sentinel-2.webp',
      alt: 'Sentinel-2 view of the Moselle River winding through vineyards and towns in Germany',
      position: '50% 50%',
    },
    preview: {
      src: '/images/eurosat-classes.webp',
      label: 'Show samples',
      alt: 'Ten labeled EuroSAT examples, including a highway and a river.',
    },
    links: [
      { label: 'Poster', href: '/projects/eurosat/poster.pdf', primary: true },
      { label: 'GitHub', href: 'https://github.com/ishan-a-ghosh/EuroSAT-Comparison' },
      { label: 'Final Report', href: '/projects/eurosat/final-report.pdf' },
    ],
  },
  {
    title: 'Beyond the Lease: Barcelona Housing Policy',
    compact: true,
    description:
      'At PEMB, I studied the history of Barcelona’s housing policy and helped develop proposals for student homestays, new Rodalies rail links and renovation funding in exchange for social housing.',
    image: {
      src: '/images/eixample.webp',
      alt: 'Aerial view of rooftops and the grid of chamfered blocks in Barcelona’s Eixample district',
      unoptimized: true,
    },
    preview: {
      src: '/images/social-housing-stock.webp',
      label: 'Show chart',
      alt: 'Social housing accounts for about 1.8% of homes in Barcelona and over 50% in Vienna, according to the presentation.',
    },
    links: [
      { label: 'Presentation', href: '/projects/beyond-the-lease/presentation.pdf', primary: true },
      { label: 'Final Report', href: '/projects/beyond-the-lease/final-report.pdf' },
    ],
  },
]
