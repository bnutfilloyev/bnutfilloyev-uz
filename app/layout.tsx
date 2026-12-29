import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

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

export const metadata: Metadata = {
  metadataBase: new URL('https://bnutfilloyev.uz'),
  title: 'Bekhruz Nutfilloev, Lead AI Engineer',
  alternates: { canonical: '/' },
  description:
    'Machine Learning Engineer with 5+ years building production AI at scale. Core engineer on the MyID biometric platform — 10M+ monthly requests across 50+ banks in Uzbekistan.',
  authors: [{ name: 'Bekhruz Nutfilloev' }],
  keywords: ['Machine Learning', 'AI Engineer', 'Computer Vision', 'Biometrics', 'Tashkent', 'Uzbekistan'],
  openGraph: {
    title: 'Bekhruz Nutfilloev, Lead AI Engineer',
    description: 'Face and palm recognition, computer vision and edge AI that work outside the lab.',
    type: 'website',
    url: 'https://bnutfilloyev.uz',
    siteName: 'Bekhruz Nutfilloev',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@bnutfilloyev',
    title: 'Bekhruz Nutfilloev, Lead AI Engineer',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${mono.variable}`}>
      <body style={{ fontFamily: 'var(--font-sans)' }}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
