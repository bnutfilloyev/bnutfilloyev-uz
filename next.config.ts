import type { NextConfig } from 'next'

const accept = (value: string) => ({ type: 'header' as const, key: 'accept', value })
const wantsMarkdown = [accept('(.*)text/markdown(.*)')]
// q=0 means "not Markdown"; a lower q than text/html means "HTML first".
const prefersHtml = [
  accept('(.*)text/markdown\\s*;\\s*q=0(\\.0*)?\\s*(,.*)?'),
  accept('(.*)text/html\\s*(;\\s*q=1(\\.0*)?\\s*)?,(.*)text/markdown\\s*;\\s*q=0(.*)'),
  accept('(.*)text/markdown\\s*;\\s*q=0[^,]*,(.*)text/html\\s*(;\\s*q=1(\\.0*)?\\s*)?(,.*)?'),
]

const nextConfig: NextConfig = {
  // Each language has its own root layout, so the 404 page cannot borrow one.
  experimental: { globalNotFound: true },
  // The ML Gap deck lives outside public/ and is read at request time
  // by /mlgap (button state) and /mlgap/slides.pdf (the file itself).
  outputFileTracingIncludes: {
    '/mlgap': ['./content/mlgap/**/*'],
    '/mlgap/slides.pdf': ['./content/mlgap/**/*'],
  },
  // Assistants and agents can read every page as Markdown (lib/markdown.ts):
  // by sending Accept: text/markdown, or by adding .md to the address.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', has: wantsMarkdown, missing: prefersHtml, destination: '/md' },
        { source: '/:path((?!api/|_next/|md(?:/|$))[^.]+)', has: wantsMarkdown, missing: prefersHtml, destination: '/md/:path' },
        { source: '/:path([^./]+).md', destination: '/md/:path' },
      ],
      afterFiles: [],
      fallback: [],
    }
  },
  async headers() {
    return [{ source: '/:path((?!api/|_next/)[^.]*)', headers: [{ key: 'Vary', value: 'rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept' }] }]
  },
}

export default nextConfig
