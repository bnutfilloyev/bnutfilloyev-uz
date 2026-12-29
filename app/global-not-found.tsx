import type { Metadata } from 'next'
import Link from 'next/link'
import s from '@/components/Plain.module.css'
import { RootShell, rootMetadata } from '@/components/RootShell'

export const metadata: Metadata = { ...rootMetadata, title: 'Page not found, bnutfilloyev.uz' }

export default function NotFound() {
  return (
    <RootShell lang="en">
    <div className={s.page}>
      <nav className={s.top} aria-label="Site"><Link href="/">bnutfilloyev.uz</Link></nav>
      <main>
        <h1>This page does not exist</h1>
        <div className={s.lead}>
          <p>The address may be old or mistyped. These pages do exist:</p>
          <p className={s.links}>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/mlgap">ML Gap talk</Link>
            <a href="/resume.pdf">Resume</a>
          </p>
        </div>
      </main>
    </div>
    </RootShell>
  )
}
