// Renders the link-preview cards (what Telegram, LinkedIn, X, WhatsApp show for a pasted link).
// Edit og/*.html, then run: npm run og
import { statSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { runChrome } from './chrome.mjs'

const root = path.resolve(import.meta.dirname, '..')
const cards = [
  ['og/home.html', 'public/opengraph-image.png'],
  ['og/mlgap.html', 'app/mlgap/opengraph-image.png'],
]

for (const [src, dest] of cards) {
  const out = path.join(root, dest)
  // The budget gives the web fonts time to arrive before the picture is taken.
  runChrome(['--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=8000', `--screenshot=${out}`, pathToFileURL(path.join(root, src)).href])
  console.log(`Wrote ${dest} (${Math.round(statSync(out).size / 1024)} KB)`)
}
