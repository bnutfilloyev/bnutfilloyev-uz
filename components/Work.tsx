import { moreProjects, projects } from '@/lib/projects'
import Reveal from './Reveal'

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <Reveal className="section-header">
          <h2 className="section-title" style={{ fontFamily: 'var(--font-serif)' }}>Selected Work</h2>
        </Reveal>

        <ul className="project-list">
          {projects.map((p, i) => (
            <Reveal key={p.num} as="li" className="project-item" delay={i * 60}>
              <span className="project-num" style={{ fontFamily: 'var(--font-mono)' }}>{p.year}</span>
              <div className="project-body">
                <h3 className="project-name">{p.name}</h3>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map(t => (
                    <span key={t} className="tag" style={{ fontFamily: 'var(--font-mono)' }}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="project-meta" style={{ fontFamily: 'var(--font-mono)' }}>
                <span className="project-cat">{p.cat}</span>
                <div className="project-links-meta">
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="proj-link">
                      {p.link.includes('github') ? 'GitHub ↗' : 'Live ↗'}
                    </a>
                  )}
                  {p.org && <span className="proj-link">{p.org}</span>}
                </div>
              </div>
              {p.link && <span className="project-arrow" aria-hidden="true">↗</span>}
            </Reveal>
          ))}
        </ul>

        <Reveal className="more-work">
          <h3 className="more-title" style={{ fontFamily: 'var(--font-serif)' }}>More things I have shipped</h3>
          <ul className="more-list">
            {moreProjects.map(p => (
              <li key={p.name}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="more-link">
                  <span className="more-year" style={{ fontFamily: 'var(--font-mono)' }}>{p.year}</span>
                  <span className="more-name">{p.name}</span>
                  <span className="more-desc">{p.desc.en}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
