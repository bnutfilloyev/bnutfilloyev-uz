import type { Metadata } from 'next'
import type { Profile } from './profile'
import { NAME, PROFILE_LANGS, SITE } from './site'

const LOCALE = { en: 'en_US', uz: 'uz_UZ', ru: 'ru_RU' }

export const profileMetadata = (p: Profile): Metadata => ({
  title: p.title,
  description: p.description,
  alternates: {
    canonical: `${SITE}${p.path}`,
    languages: PROFILE_LANGS,
    types: { 'text/markdown': `${SITE}${p.path}.md` },
  },
  openGraph: {
    type: 'profile',
    title: p.title,
    description: p.description,
    url: `${SITE}${p.path}`,
    siteName: NAME.en,
    locale: LOCALE[p.lang],
    alternateLocale: Object.values(LOCALE).filter(l => l !== LOCALE[p.lang]),
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: p.name }],
  },
  twitter: { card: 'summary_large_image', site: '@bnutfilloyev', title: p.title, description: p.description, images: ['/opengraph-image.png'] },
})
