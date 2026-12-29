import { CHANNELS, EMAIL, NAME, PROFILE_LANGS, SITE, UPDATED } from './site'
import { en, type Profile } from './profile'

export const PERSON_ID = `${SITE}/#person`
const SITE_ID = `${SITE}/#website`

const org = (name: string, url?: string) => ({ '@type': 'Organization', name, ...(url ? { url } : {}) })

/** The full record. Used on /about, where every value is also readable on the page. */
export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: NAME.en,
  alternateName: [NAME.uz, NAME.ru, 'bnutfilloyev'],
  givenName: 'Bekhruz',
  familyName: 'Nutfilloev',
  url: SITE,
  mainEntityOfPage: `${SITE}/about`,
  description: en.bio.text,
  jobTitle: 'Lead AI Engineer',
  email: `mailto:${EMAIL}`,
  worksFor: org('AI Implementation Group', 'https://aigroup.uz'),
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Tashkent University of Information Technologies', url: 'https://tuit.uz' },
    { '@type': 'CollegeOrUniversity', name: 'Innopolis University', url: 'https://innopolis.university' },
  ],
  hasOccupation: [
    { '@type': 'Role', startDate: '2025-01', hasOccupation: { '@type': 'Occupation', name: 'Lead AI Engineer' } },
    { '@type': 'Role', startDate: '2021-11', endDate: '2025-01', description: 'UZINFOCOM, core engineer on MyID and PalmID', hasOccupation: { '@type': 'Occupation', name: 'Machine Learning Engineer and Researcher' } },
  ],
  knowsAbout: ['Face recognition', 'Palm vein recognition', 'Liveness detection', 'Face anti-spoofing', 'Biometrics', 'Computer vision', 'Edge AI', 'Machine learning', 'Semantic search'],
  award: en.awards.items.map(a => a.text),
  address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' },
  sameAs: CHANNELS.map(c => c.href),
}

/** Who wrote it: for pages about something else. Same @id, so it still leads to the full record. */
export const author = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: person.name,
  url: SITE,
  jobTitle: person.jobTitle,
  worksFor: person.worksFor,
}

const basics = {
  ...author,
  alternateName: [NAME.uz, 'bnutfilloyev'],
  mainEntityOfPage: person.mainEntityOfPage,
  email: person.email,
  address: person.address,
  sameAs: person.sameAs,
}

export const website = {
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: SITE,
  name: NAME.en,
  alternateName: [NAME.uz, 'bnutfilloyev.uz'],
  inLanguage: ['en', 'uz', 'ru'],
  publisher: { '@id': PERSON_ID },
}

export const homeGraph = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    website,
    // The same words as the first screen of the home page.
    { ...basics, description: 'Lead AI Engineer at AI Implementation Group in Tashkent, Uzbekistan. Before that, a core engineer on MyID and PalmID.' },
    {
      '@type': 'CreativeWork',
      name: 'Bitta dubl',
      description: 'A 3D film for the browser in one unbroken take, a gift for the film director Sarvar Karimov.',
      url: 'https://sk.bnutfilloyev.uz',
      dateCreated: '2026-12',
      creator: { '@id': PERSON_ID },
    },
  ],
})

export const profileGraph = (p: Profile) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${SITE}${p.path}#page`,
      url: `${SITE}${p.path}`,
      name: p.title,
      description: p.description,
      inLanguage: p.lang,
      dateModified: UPDATED[p.path],
      isPartOf: { '@id': SITE_ID },
      mainEntity: { '@id': PERSON_ID },
      workTranslation: Object.entries(PROFILE_LANGS).filter(([l]) => l !== p.lang && l !== 'x-default').map(([, url]) => ({ '@id': `${url}#page` })),
    },
    p.lang === 'en'
      ? person
      : { ...basics, alternateName: person.alternateName, description: p.bio.text, award: p.awards.items.map(a => a.text) },
    website,
  ],
})

/** JSON for a <script type="application/ld+json">. */
export const ld = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') })
