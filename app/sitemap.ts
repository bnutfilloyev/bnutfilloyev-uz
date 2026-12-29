import type { MetadataRoute } from 'next'
import { PROFILE_LANGS, SITE, UPDATED, type PagePath } from '@/lib/site'

const translated = new Set<string>(['/about', '/uz', '/ru'])

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(UPDATED) as PagePath[]).map(p => ({
    url: p === '/' ? SITE : SITE + p,
    lastModified: UPDATED[p],
    ...(translated.has(p) ? { alternates: { languages: PROFILE_LANGS } } : {}),
  }))
}
