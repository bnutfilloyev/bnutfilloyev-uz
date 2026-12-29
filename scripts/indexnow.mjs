// Tells Bing, Yandex and other IndexNow engines which pages exist or changed.
// Run after a deploy that changed content: npm run indexnow
const SITE = 'https://bnutfilloyev.uz'
const KEY = '01c40cd1d5b01dc69fb58abbe6d1d192' // public on purpose: the engines check it at ${SITE}/${KEY}.txt

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text()
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
})
console.log(res.status, res.statusText, urlList)
if (!res.ok) process.exit(1)
