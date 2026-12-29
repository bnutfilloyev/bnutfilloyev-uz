import Link from 'next/link'
import { CHANNELS } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="wrap" style={{ fontFamily: 'var(--font-mono)' }}>
        <span className="footer-left">© {new Date().getFullYear()} Bekhruz Nutfilloev</span>
        <nav className="footer-links" aria-label="Links">
          {CHANNELS.map(l => (
            <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">{l.name}</a>
          ))}
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <span className="footer-right">Lead AI Engineer, Tashkent</span>
      </div>
    </footer>
  )
}
