import { notFoundMd, PAGES } from '@/lib/markdown'

// Reached through the rewrites in next.config.ts, never linked directly.
export async function GET(_req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const key = (await params).path?.join('/') ?? ''
  const page = Object.hasOwn(PAGES, key) ? PAGES[key] : undefined
  const headers = { 'Content-Type': 'text/markdown; charset=utf-8', Vary: 'Accept', 'Cache-Control': 'public, max-age=0, must-revalidate' }
  if (!page) return new Response(notFoundMd, { status: 404, headers })
  return new Response(page.body(), { headers: { ...headers, 'Content-Language': page.lang, Link: `<${page.canonical}>; rel="canonical"` } })
}
