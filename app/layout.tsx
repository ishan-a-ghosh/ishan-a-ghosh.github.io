import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { EditorialFooter } from '@/components/editorial/editorial-footer'
import { EditorialNavigation } from '@/components/editorial/editorial-navigation'
import { PageTransitionProvider } from '@/components/editorial/page-transition'
import { siteConfig } from '@/lib/data/site'
import './globals.css'

const playfair = localFont({
  src: './fonts/playfair-italic.woff2',
  style: 'italic',
  weight: '300 900',
  variable: '--font-playfair',
  adjustFontFallback: 'Times New Roman',
})

const sourceSerif = localFont({
  src: [
    { path: './fonts/source-serif.woff2', weight: '200 900', style: 'normal' },
    { path: './fonts/source-serif-italic.woff2', weight: '200 900', style: 'italic' },
  ],
  variable: '--font-source-serif',
  adjustFontFallback: 'Times New Roman',
})

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: 'website',
    siteName: siteConfig.name,
  },
  twitter: {
    card: 'summary',
    title: siteConfig.name,
    description: siteConfig.description,
  },
  icons: { icon: '/icon.svg' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#005214',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSerif.variable} bg-background`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ivory focus:px-3 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <PageTransitionProvider>
          <div className="relative">
            <EditorialNavigation />
            <main id="main" tabIndex={-1}>
              {children}
            </main>
            <EditorialFooter />
          </div>
        </PageTransitionProvider>
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
