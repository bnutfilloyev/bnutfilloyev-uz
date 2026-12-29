import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import '@/app/globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

const CARD = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: 'Bekhruz Nutfilloev, Lead AI Engineer in Tashkent. Face and palm recognition that works outside the lab.',
}

export const rootMetadata: Metadata = {
  metadataBase: new URL('https://bnutfilloyev.uz'),
  title: 'Bekhruz Nutfilloev, Lead AI Engineer',
  description:
    'Bekhruz Nutfilloev (Bexruz Nutfilloyev) is Lead AI Engineer in Tashkent: face and palm recognition, liveness detection, edge AI. Before that, MyID and PalmID.',
  authors: [{ name: 'Bekhruz Nutfilloev' }],
  openGraph: {
    title: 'Bekhruz Nutfilloev, Lead AI Engineer',
    description: 'Face and palm recognition, computer vision and edge AI that work outside the lab.',
    type: 'website',
    url: 'https://bnutfilloyev.uz',
    siteName: 'Bekhruz Nutfilloev',
    images: [CARD],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@bnutfilloyev',
    title: 'Bekhruz Nutfilloev, Lead AI Engineer',
    images: [CARD],
  },
}

/** One per language, so <html lang> is right on every page (see the layout.tsx files in app/). */
export function RootShell({ lang, children }: { lang: 'en' | 'uz' | 'ru'; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${cormorant.variable} ${inter.variable} ${mono.variable}`}>
      <body style={{ fontFamily: 'var(--font-sans)' }}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
