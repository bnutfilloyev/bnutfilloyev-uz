import Link from 'next/link'
import Reveal from './Reveal'

interface GitHubStats { repos: number; followers: number }

export default function About({ stats }: { stats: GitHubStats | null }) {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <Reveal className="section-header">
          <h2 className="section-title" style={{ fontFamily: 'var(--font-serif)' }}>About</h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-text">
            <p>
              I&apos;m Bekhruz Nutfilloev (Bexruz Nutfilloyev in Uzbek), <strong>Lead AI Engineer</strong> at
              AI Implementation Group in Tashkent, with 5+ years of machine learning in production.
              I work on face and palm recognition, computer vision and edge AI: systems that have to
              hold up in real life, not just in notebooks.
            </p>
            <p>
              At <strong>UZINFOCOM LLC</strong>, I was a core engineer on MyID, the face check that banks
              and payment services in Uzbekistan use, and on PalmID, which reads the veins in your palm. That meant
              fraudsters, regulation, encrypted models on small devices and answers in milliseconds.
            </p>
            <p>
              I hold degrees in <strong>Software Engineering</strong> (TUIT) and
              <strong> Artificial Intelligence</strong> (Innopolis University), and have won three
              national and international AI competitions.
            </p>
            <p>
              <Link href="/about" className="about-more">Full profile, talks and a short bio</Link>, also{' '}
              <Link href="/uz" className="about-more" hrefLang="uz" lang="uz">oʻzbekcha</Link> and{' '}
              <Link href="/ru" className="about-more" hrefLang="ru" lang="ru">на русском</Link>.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <ul className="about-facts" style={{ fontFamily: 'var(--font-mono)' }}>
              {[
                { key: 'Current',   val: 'AI Implementation Group' },
                { key: 'Location',  val: 'Tashkent, Uzbekistan' },
                { key: 'Education', val: 'TUIT + Innopolis University' },
                { key: 'GitHub',    val: <a href="https://github.com/bnutfilloyev" target="_blank" rel="noopener noreferrer">@bnutfilloyev</a> },
                { key: 'Public repos', val: stats ? `${stats.repos}` : '75' },
                { key: 'GitHub followers', val: stats ? `${stats.followers}` : '95' },
              ].map((f, i) => (
                <li key={i} className="about-fact">
                  <span className="fact-key">{f.key}</span>
                  <span className="fact-val">{f.val}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
