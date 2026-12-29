import type { Metadata } from 'next'
import Link from 'next/link'
import s from '@/components/Plain.module.css'
import { privacy } from '@/lib/privacy'
import { NAME, SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy, bnutfilloyev.uz',
  description: privacy.description,
  alternates: { canonical: `${SITE}/privacy`, types: { 'text/markdown': `${SITE}/privacy.md` } },
  openGraph: {
    type: 'website',
    title: 'Privacy, bnutfilloyev.uz',
    description: privacy.description,
    url: `${SITE}/privacy`,
    siteName: NAME.en,
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: NAME.en }],
  },
  twitter: { card: 'summary_large_image', site: '@bnutfilloyev', title: 'Privacy, bnutfilloyev.uz', description: privacy.description, images: ['/opengraph-image.png'] },
}

export default function Privacy() {
  return (
    <div className={s.page}>
      <nav className={s.top} aria-label="Site"><Link href="/">bnutfilloyev.uz</Link><Link href="/about">About</Link></nav>
      <main>
        <h1>Privacy</h1>
        <div className={s.lead}>{privacy.lead.map(t => <p key={t}>{t}</p>)}</div>
        {privacy.sections.map(x => (
          <section key={x.h}><h2>{x.h}</h2><p>{x.p}</p></section>
        ))}
      </main>
      <footer className={s.foot}><p>Updated 30 December 2026</p></footer>
    </div>
  )
}
