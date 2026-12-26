import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import { ANALYTICS, SITE_URL } from '@/lib/site'
import { themeScript } from '@/lib/theme'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Kyzen Labs | Websites, business systems and AI automation',
    template: '%s | Kyzen Labs',
  },
  description:
    'Kyzen Labs designs and builds websites, business systems and AI automation, and the senior people doing the work are the people you talk to.',
  openGraph: { siteName: 'Kyzen Labs', type: 'website' },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The theme script and Cloudflare both add to this tag, so it can differ from the built page.
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script defer {...ANALYTICS} />
      </head>
      <body>{children}</body>
    </html>
  )
}
