import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import { slidesAvailable } from '@/lib/mlgap'
import { author, ld } from '@/lib/schema'
import { UPDATED } from '@/lib/site'
import { closing, lessons, steps, talk, TALK_TITLE } from '@/lib/talk'
import { Space_Grotesk } from 'next/font/google'
import s from './mlgap.module.css'

const grotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-grotesk',
  display: 'swap',
})

const TITLE = '99.9% in the Lab. 19 Million in Real Life. Talk by Bekhruz Nutfilloev'
const DESCRIPTION =
  'Slides and text: why 99.9% accuracy is not enough, false accept and false reject, APCER and BPCER, and how face checks are attacked and defended.'
const URL = 'https://bnutfilloyev.uz/mlgap'
const TELEGRAM = 'https://t.me/bnutfilloyev'
const LINKEDIN = 'https://linkedin.com/in/bnutfilloyev'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL, types: { 'text/markdown': `${URL}.md` } },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'Bekhruz Nutfilloev',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@bnutfilloyev',
    title: TITLE,
    description: DESCRIPTION,
  },
}

const articleLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TALK_TITLE,
  description: DESCRIPTION,
  url: URL,
  image: 'https://bnutfilloyev.uz/mlgap/opengraph-image.png',
  inLanguage: 'en',
  datePublished: '2026-11-24T13:30:00+05:00',
  dateModified: UPDATED['/mlgap'],
  author,
  about: ['Face recognition', 'Liveness detection', 'False accept rate', 'False reject rate', 'APCER', 'BPCER', 'Palm vein recognition'],
}

export const viewport: Viewport = {
  themeColor: '#0F1217',
}

// Re-rendered at most once a minute, so the slides button switches on by itself
// shortly after SLIDES_UNLOCK_AT (lib/mlgap.ts) — no rebuild needed.
export const revalidate = 60

// Slide 43 order ("@bnutfilloyev on Instagram · X · Telegram"), then LinkedIn.
const channels = [
  { name: 'Instagram', href: 'https://www.instagram.com/bnutfilloyev/' },
  { name: 'X',         href: 'https://x.com/bnutfilloyev' },
  { name: 'Telegram',  href: TELEGRAM },
  { name: 'LinkedIn',  href: LINKEDIN },
]

type Resource = { name: string; desc: string; href: string; host: string }

const standards: Resource[] = [
  {
    name: 'ISO/IEC 30107-3',
    desc: 'Biometric presentation attack detection — testing and reporting. Where APCER and BPCER are defined.',
    href: 'https://www.iso.org/standard/79520.html',
    host: 'iso.org',
  },
]

const datasets: Resource[] = [
  {
    name: 'CelebA-Spoof',
    desc: 'Large-scale face anti-spoofing dataset with rich annotations.',
    href: 'https://github.com/ZhangYuanhan-AI/CelebA-Spoof',
    host: 'github.com',
  },
  {
    name: 'OULU-NPU',
    desc: 'Mobile face presentation attack database with real-world variations.',
    href: 'https://sites.google.com/site/oulunpudatabase/',
    host: 'sites.google.com',
  },
  {
    name: 'CASIA-SURF',
    desc: 'Large-scale multi-modal face anti-spoofing dataset and benchmark.',
    href: 'https://arxiv.org/abs/1812.00408',
    host: 'arxiv.org',
  },
]

function ResourceList({ items }: { items: Resource[] }) {
  return (
    <ul className={s.resources}>
      {items.map(r => (
        <li key={r.name}>
          <a href={r.href} target="_blank" rel="noopener noreferrer" className={s.resource}>
            <span className={s.resName}>{r.name}</span>
            <span className={s.resDesc}>{r.desc}</span>
            <span className={s.resHost}>
              {r.host} <span aria-hidden="true">↗</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function MlGap() {
  const hasSlides = slidesAvailable()

  return (
    <div className={`${s.page} ${grotesk.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(articleLd)} />
      <header className={s.hero}>
        <div className={s.container}>
          <p className={s.eyebrow}>
            ML GAP <span className={s.sep}>·</span> TECHSTARS STARTUP WEEK TASHKENT{' '}
            <span className={s.sep}>·</span> 24.11.2026
          </p>

          <div className={s.frame}>
            <span className={`${s.corner} ${s.tl}`} aria-hidden="true" />
            <span className={`${s.corner} ${s.tr}`} aria-hidden="true" />
            <span className={`${s.corner} ${s.bl}`} aria-hidden="true" />
            <span className={`${s.corner} ${s.br}`} aria-hidden="true" />
            <span className={s.scanLine} aria-hidden="true" />
            <h1 className={s.title}>
              <span className={s.line}>99.9%</span>{' '}
              <span className={s.line}>in the Lab.</span>{' '}
              <span className={`${s.line} ${s.orange}`}>19 Million</span>{' '}
              <span className={s.line}>in Real Life.</span>
            </h1>
          </div>

          <div className={s.intro}>
            <p className={s.subtitle}>
              How biometric systems are built, tested and defended. Lessons from MyID and PalmID.
            </p>
            <p className={s.byline}>
              <span className={s.name}>Bekhruz Nutfilloev</span>
              <span className={s.role}>Lead AI Engineer, AIIG (AI Implementation Group)</span>
            </p>
          </div>

          <div className={s.actions}>
            {hasSlides ? (
              <a href="/mlgap/slides.pdf" className={s.primary}>
                Download the slides (PDF)
              </a>
            ) : (
              <p className={s.pending} aria-disabled="true">
                <span className={s.rec} aria-hidden="true" />
                Slides go live right after the talk
              </p>
            )}

            <div className={s.follow}>
              <p className={s.followHead} id="follow">@bnutfilloyev on</p>
              <ul className={s.channels} aria-labelledby="follow">
                {channels.map(c => (
                  <li key={c.name}>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={s.channel}
                      aria-label={`@bnutfilloyev on ${c.name}`}
                    >
                      {c.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className={`${s.section} ${s.panel}`} aria-labelledby="anatomy">
          <div className={s.container}>
            <h2 id="anatomy" className={s.h2}>Anatomy of two seconds</h2>
            <div className={s.track}>
              <span className={`${s.tick} ${s.tickStart}`} aria-hidden="true">0 s</span>
              <ol className={s.steps}>
                {steps.map(st => (
                  <li key={st.n} className={s.step}>
                    <span className={s.node} aria-hidden="true" />
                    <h3 className={s.stepName}>
                      <span className={s.stepNum}>{st.n}</span> {st.name}
                    </h3>
                    <p className={s.stepQ}>{st.q}</p>
                    <p className={s.stepD}>{st.d}</p>
                  </li>
                ))}
              </ol>
              <span className={`${s.tick} ${s.tickEnd}`} aria-hidden="true">2 s</span>
            </div>
          </div>
        </section>

        <section className={s.section} aria-labelledby="lessons">
          <div className={s.container}>
            <h2 id="lessons" className={s.h2}>Three lessons</h2>
            <ul className={s.lessons}>
              {lessons.map(l => (
                <li key={l.head} className={s.lesson}>{l.head}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.section} aria-labelledby="text">
          <div className={s.container}>
            <h2 id="text" className={s.h2}>The talk in text</h2>
            <div className={s.text}>
              {talk.map(t => (
                <section key={t.id} id={t.id} className={s.part}>
                  <h3 className={s.partHead}>{t.heading}</h3>
                  {t.paras.map(p => <p key={p}>{p}</p>)}
                  {t.rows && (
                    <table className={s.table}>
                      <thead><tr>{t.rows.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
                      <tbody>
                        {t.rows.body.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}
                      </tbody>
                    </table>
                  )}
                  {t.after && <p>{t.after}</p>}
                </section>
              ))}
              <p className={s.closing}>{closing}</p>
              <p className={s.added}>Text version added on 30 December 2026.</p>
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.panel}`} aria-labelledby="deeper">
          <div className={s.container}>
            <h2 id="deeper" className={s.h2}>Go deeper</h2>
            <h3 className={s.groupHead}>The standard</h3>
            <ResourceList items={standards} />
            <h3 className={s.groupHead}>Face anti-spoofing datasets</h3>
            <ResourceList items={datasets} />
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.container}>
          <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className={s.ask}>
            Questions? <span className={s.cyan}>Ask me on Telegram</span>
          </a>
          <Link href="/about" className={s.home}>
            About Bekhruz
          </Link>
          <Link href="/" className={s.home}>
            bnutfilloyev.uz
          </Link>
        </div>
      </footer>
    </div>
  )
}
