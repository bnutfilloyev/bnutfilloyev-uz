import { EMAIL } from '@/lib/site'
import Reveal from './Reveal'

const links = [
  { platform: 'Telegram',  label: '@bnutfilloyev',              href: 'https://t.me/bnutfilloyev' },
  { platform: 'Instagram', label: '@bnutfilloyev',              href: 'https://www.instagram.com/bnutfilloyev/' },
  { platform: 'X',         label: '@bnutfilloyev',              href: 'https://x.com/bnutfilloyev' },
  { platform: 'LinkedIn',  label: 'linkedin.com/in/bnutfilloyev', href: 'https://www.linkedin.com/in/bnutfilloyev/' },
  { platform: 'GitHub',    label: 'github.com/bnutfilloyev',    href: 'https://github.com/bnutfilloyev' },
  { platform: 'Email',     label: EMAIL,                        href: `mailto:${EMAIL}` },
  { platform: 'Phone',     label: '+998 88 300 10 01',          href: 'tel:+998883001001' },
]

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <Reveal className="section-header">
          <h2 className="section-title" style={{ fontFamily: 'var(--font-serif)' }}>Contact</h2>
        </Reveal>

        <div className="contact-inner">
          <Reveal>
            <p className="contact-lead" style={{ fontFamily: 'var(--font-serif)' }}>
              Open to <strong>new projects</strong>,<br />
              collaborations &amp; full-time roles.
            </p>
            <p className="contact-note">Telegram is the fastest way to reach me.</p>
            <div className="contact-actions">
              <a href="https://t.me/bnutfilloyev" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Write on Telegram
              </a>
              <a href={`mailto:${EMAIL}`} className="btn btn-ghost">Send an email</a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <ul className="contact-links">
              {links.map(l => (
                <li key={l.platform} className="contact-link-item">
                  <a href={l.href} className="contact-link"
                    target={l.href.startsWith('http') ? '_blank' : undefined}
                    rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    <span className="cl-platform" style={{ fontFamily: 'var(--font-mono)' }}>{l.platform}</span>
                    <span className="cl-label">{l.label}</span>
                    <span className="cl-arrow" aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
