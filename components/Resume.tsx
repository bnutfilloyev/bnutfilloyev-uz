import Link from 'next/link'
import { jobs } from '@/lib/career'
import Reveal from './Reveal'

export default function Resume() {
  return (
    <section className="resume" id="resume">
      <div className="wrap">
        <Reveal className="section-header">
          <h2 className="section-title" style={{ fontFamily: 'var(--font-serif)' }}>Experience</h2>
          <span className="section-count" style={{ fontFamily: 'var(--font-mono)' }}>2021–present</span>
        </Reveal>

        <div className="resume-cols">
          <Reveal>
            <p className="resume-col-head" style={{ fontFamily: 'var(--font-mono)' }}>Work history</p>
            <ul className="exp-list">
              {jobs.map((e) => (
                <li key={e.date} className="exp-item">
                  <p className="exp-date" style={{ fontFamily: 'var(--font-mono)' }}>{e.date}</p>
                  <p className="exp-role">{e.role}</p>
                  <p className="exp-org">{e.org}</p>
                  {e.desc && <p className="exp-desc">{e.desc}</p>}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150}>
            <p className="resume-col-head" style={{ fontFamily: 'var(--font-mono)' }}>Education</p>
            <ul className="exp-list">
              {[
                { date: '2020 — 2024', role: 'B.Sc. Software Engineering', org: 'Tashkent University of Information Technologies' },
                { date: '2022 — 2023', role: 'B.Eng. Artificial Intelligence', org: 'Innopolis University' },
              ].map(e => (
                <li key={e.date} className="exp-item">
                  <p className="exp-date" style={{ fontFamily: 'var(--font-mono)' }}>{e.date}</p>
                  <p className="exp-role">{e.role}</p>
                  <p className="exp-org">{e.org}</p>
                </li>
              ))}
            </ul>

            <p className="resume-col-head" style={{ fontFamily: 'var(--font-mono)', marginTop: 40 }}>Awards</p>
            <ul className="exp-list">
              {[
                { role: 'World AI & Data Challenge', org: 'Winner' },
                { role: 'Open Data Challenge Uzbekistan', org: 'Winner' },
                { role: 'Voice AI Challenge 2021', org: 'Winner' },
              ].map(e => (
                <li key={e.role} className="exp-item">
                  <p className="exp-role">{e.role}</p>
                  <p className="exp-org">{e.org}</p>
                </li>
              ))}
            </ul>

            <p className="resume-col-head" style={{ fontFamily: 'var(--font-mono)', marginTop: 40 }}>Speaking</p>
            <ul className="exp-list">
              <li className="exp-item">
                <p className="exp-date" style={{ fontFamily: 'var(--font-mono)' }}>24 November 2026</p>
                <p className="exp-role"><Link href="/mlgap">99.9% in the Lab. 19 Million in Real Life. ↗</Link></p>
                <p className="exp-org">Techstars Startup Week Tashkent</p>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={200} className="resume-cta">
          <div className="resume-cta-text">
            <h3>Full resume available</h3>
            <p>PDF — detailed experience, projects and references.</p>
          </div>
          <a href="/resume.pdf" download="Bekhruz_Nutfilloev_Resume.pdf" className="btn btn-primary">
            Download PDF ↓
          </a>
        </Reveal>
      </div>
    </section>
  )
}
