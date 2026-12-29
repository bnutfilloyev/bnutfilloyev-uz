// Runs headless Chrome with a throwaway profile, so the user's own Chrome session is never touched.
// Set CHROME_PATH if Chrome lives somewhere else.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find(p => p && existsSync(p))

export function runChrome(args) {
  if (!chrome) {
    console.error('Chrome not found. Set CHROME_PATH to a Chrome/Chromium binary.')
    process.exit(1)
  }
  const profile = mkdtempSync(path.join(tmpdir(), 'site-chrome-'))
  try {
    execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${profile}`, ...args], { stdio: 'pipe' })
  } finally {
    rmSync(profile, { recursive: true, force: true })
  }
}
