import Link from 'next/link'
import { moreProjects } from '@/lib/projects'
import type { Item, Profile, Row } from '@/lib/profile'
import { ld, profileGraph } from '@/lib/schema'
import { CHANNELS, EMAIL } from '@/lib/site'
import s from './Plain.module.css'

const LANGS = [
  { lang: 'en', href: '/about', label: 'English' },
  { lang: 'uz', href: '/uz', label: 'Oʻzbekcha' },
  { lang: 'ru', href: '/ru', label: 'Русский' },
]

function Items({ items }: { items: Item[] }) {
  return (
    <ul className={s.items}>
      {items.map(i => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          {i.meta && <p className={s.meta}>{i.meta}</p>}
          <p>{i.text}</p>
          {i.links && (
            <p className={s.links}>
              {i.links.map(l => <a key={l.href} href={l.href}>{l.text}</a>)}
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}

function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul className={s.rows}>
      {rows.map(r => (
        <li key={r.when + r.where}>
          <span>{r.when}</span>
          <span><strong>{r.what}</strong>, {r.where}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ProfilePage({ p }: { p: Profile }) {
  return (
    <div className={s.page} lang={p.lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(profileGraph(p))} />
      <nav className={s.top} aria-label={p.otherLangs}>
        <Link href="/">bnutfilloyev.uz</Link>
        <ul className={s.langs}>
          {LANGS.map(l => (
            <li key={l.lang}>
              {l.lang === p.lang
                ? <span aria-current="page">{l.label}</span>
                : <Link href={l.href} hrefLang={l.lang} lang={l.lang}>{l.label}</Link>}
            </li>
          ))}
        </ul>
      </nav>

      <main>
        <h1>{p.name}</h1>
        <div className={s.lead}>{p.lead.map(t => <p key={t}>{t}</p>)}</div>
        <dl className={s.facts}>
          {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>

        <h2 id="work">{p.work.heading}</h2>
        <Items items={p.work.items} />

        <h2 id="products">{p.more.heading}</h2>
        <p>{p.more.intro}</p>
        <ul className={s.rows}>
          {moreProjects.map(m => (
            <li key={m.name}>
              <span><a href={m.href}>{m.name}</a>, {m.year}</span>
              <span>{m.desc[p.lang]}</span>
            </li>
          ))}
        </ul>

        <h2 id="career">{p.career.heading}</h2>
        <Rows rows={p.career.rows} />

        <h2 id="talks">{p.talks.heading}</h2>
        <Items items={p.talks.items} />

        <h2 id="education">{p.education.heading}</h2>
        <Rows rows={p.education.rows} />

        <h2 id="competitions">{p.awards.heading}</h2>
        <ul className={s.list}>
          {p.awards.items.map(a => <li key={a.text}>{a.href ? <a href={a.href}>{a.text}</a> : a.text}</li>)}
        </ul>

        <h2 id="questions">{p.questions.heading}</h2>
        <div className={s.qa}>
          {p.questions.items.map(i => <div key={i.q}><h3>{i.q}</h3><p>{i.a}</p></div>)}
        </div>

        <h2 id="bio">{p.bio.heading}</h2>
        <p>{p.bio.intro}</p>
        <p className={s.bio}>{p.bio.text}</p>

        <h2 id="contact">{p.contact.heading}</h2>
        <p>{p.contact.text}</p>
        <ul className={s.contact}>
          <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          {CHANNELS.map(c => <li key={c.name}><a href={c.href}>{c.name}</a></li>)}
        </ul>
      </main>

      <footer className={s.foot}><p>{p.updated}</p></footer>
    </div>
  )
}
