import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://sharpsites.co.nz'),
  title: { default: 'Sharpsites | Websites that make your business stand out', template: '%s | Sharpsites' },
  description: 'Thoughtful website design and development for New Zealand businesses. Auckland and North Shore web design, built around your next step.',
  openGraph: { type: 'website', locale: 'en_NZ', siteName: 'Sharpsites', title: 'Sharpsites | Websites that make your business stand out', description: 'Thoughtful website design and development for New Zealand businesses.' },
  generator: 'Sharpsites',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f6f2',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-NZ">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Sharpsites', url: process.env.NEXT_PUBLIC_SITE_URL || 'https://sharpsites.co.nz', description: 'Website design and development for New Zealand businesses.', areaServed: [{ '@type': 'City', name: 'Auckland' }, { '@type': 'Country', name: 'New Zealand' }], knowsAbout: ['Website design', 'Website development', 'E-commerce', 'Search engine optimisation', 'Website maintenance'] }) }} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
