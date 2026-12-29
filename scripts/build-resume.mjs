// Renders resume/resume.html to public/resume.pdf with headless Chrome.
// Usage: npm run resume
import { statSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { runChrome } from './chrome.mjs'

const root = path.resolve(import.meta.dirname, '..')
const src = path.join(root, 'resume', 'resume.html')
const out = path.join(root, 'public', 'resume.pdf')

runChrome(['--no-pdf-header-footer', '--virtual-time-budget=3000', `--print-to-pdf=${out}`, pathToFileURL(src).href])

console.log(`Wrote ${path.relative(root, out)} (${Math.round(statSync(out).size / 1024)} KB)`)
