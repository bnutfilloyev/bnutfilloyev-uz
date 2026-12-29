export const SITE = 'https://bnutfilloyev.uz'
export const EMAIL = 'bnutfilloyev@gmail.com'

/** Every way the name is written in public. Shown on the page and used as alternateName. */
export const NAME = { en: 'Bekhruz Nutfilloev', uz: 'Bexruz Nutfilloyev', ru: 'Бехруз Нутфиллоев' } as const

export const CHANNELS = [
  { name: 'Instagram', href: 'https://www.instagram.com/bnutfilloyev/' },
  { name: 'X', href: 'https://x.com/bnutfilloyev' },
  { name: 'Telegram', href: 'https://t.me/bnutfilloyev' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/bnutfilloyev/' },
  { name: 'GitHub', href: 'https://github.com/bnutfilloyev' },
  { name: 'YouTube', href: 'https://www.youtube.com/@bnutfilloyev' },
] as const

/**
 * When the words on each page last really changed (sitemap lastmod, dateModified).
 * Search engines stop trusting these dates if they move without a real change.
 */
export const UPDATED = {
  '/': '2026-12-30',
  '/about': '2026-12-30',
  '/uz': '2026-12-30',
  '/ru': '2026-12-30',
  '/mlgap': '2026-12-30',
  '/privacy': '2026-12-30',
} as const

export type PagePath = keyof typeof UPDATED

/** The same page in three languages. */
export const PROFILE_LANGS = { en: `${SITE}/about`, uz: `${SITE}/uz`, ru: `${SITE}/ru`, 'x-default': `${SITE}/about` }
