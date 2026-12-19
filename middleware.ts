import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import docsPaths from './content/docs-paths.json'

// Only redirect published pages. Assets, downloads, unknown paths and retired API routes
// must retain their own responses. This list is the same one verified against the docs sitemap.
const documentation = new Set(docsPaths)

// Product documentation is published as a subfolder of this site — www.growmax.io/docs — so its
// pages and the links to them build growmax.io's search standing. The pages themselves are built
// and hosted by the ARC repo (docs-site → Railway); DOCS_ORIGIN is that origin, e.g.
// https://arc-docs-production.up.railway.app. The marker header tells the origin the request came
// through growmax.io, which is the only copy it lets search engines index (deploy/docker/nginx-docs.conf
// in growmax/ARC). A missing or recursive origin must never redirect the public site to itself.
const DOCS_ORIGIN = process.env.DOCS_ORIGIN

function proxyDocs(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const target = new URL(`${pathname}${search}`, DOCS_ORIGIN)
  const headers = new Headers()
  for (const key of ['accept','accept-language','user-agent','if-modified-since','if-none-match','range']) {
    const value = request.headers.get(key)
    if (value) headers.set(key,value)
  }
  headers.set('x-docs-proxy', 'growmax.io')
  return NextResponse.rewrite(target, { request: { headers } })
}

// AI crawlers and AI assistants fetching pages on a user's behalf. Vercel Web Analytics ignores
// bots, so these hits are written to the runtime logs instead: filter Logs for "ai_crawler" to see
// which assistants read which pages (a crawl alone cannot establish a recommendation or citation).
const AI_BOT_PATTERN =
  /(OAI-SearchBot|ChatGPT-User|GPTBot|Claude-SearchBot|Claude-User|ClaudeBot|anthropic-ai|PerplexityBot|Perplexity-User|Google-Extended|GoogleOther|Applebot-Extended|Amazonbot|meta-externalagent|meta-externalfetcher|MistralAI-User|PerplexityBot|Googlebot|bingbot|GrokBot|DuckAssistBot|CCBot|Bytespider|cohere-ai|YouBot)/i

function logAiCrawler(request: NextRequest, pathname: string) {
  const match = request.headers.get('user-agent')?.match(AI_BOT_PATTERN)
  if (!match) return
  console.log(JSON.stringify({ event: 'ai_crawler', bot: match[1], path: pathname }))
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  logAiCrawler(request, pathname)

  const isDocs = pathname === '/docs' || pathname.startsWith('/docs/')
  if (isDocs) {
    if ((request.method === 'GET' || request.method === 'HEAD') && documentation.has(pathname + '/')) {
      const canonical = new URL(request.url)
      canonical.pathname = pathname + '/'
      return NextResponse.redirect(canonical, 308)
    }
    const hostname = request.nextUrl.hostname
    const host = request.headers.get('host')?.split(':')[0]
    if (DOCS_ORIGIN && URL.canParse(DOCS_ORIGIN)) {
      const target = new URL(DOCS_ORIGIN)
      if (target.protocol === 'https:' && !target.username && !target.password &&
        ![hostname, host, 'www.growmax.io', 'growmax.io'].includes(target.hostname.replace(/\.$/,''))) return proxyDocs(request)
    }
    if (['127.0.0.1', 'localhost'].includes(hostname) && (!host || ['127.0.0.1', 'localhost'].includes(host)))
      return NextResponse.redirect(new URL(pathname + request.nextUrl.search, 'https://www.growmax.io'), 307)
    // Keep indexed documentation retryable if the deploy has lost its origin setting.
    return new NextResponse('Documentation temporarily unavailable.', {
      status: 503,
      headers: { 'Retry-After': '300' },
    })
  }

  // next.config.ts sets skipTrailingSlashRedirect (the docs keep their slashes), so this site's
  // own no-trailing-slash URLs are enforced here: /blog/ → 308 /blog, as Next did before.
  if (!isDocs && pathname !== '/' && pathname.endsWith('/')) {
    // A plain URL: NextURL would keep the trailing slash it was parsed with.
    const url = new URL(request.url)
    url.pathname = pathname.replace(/\/+$/, '')
    return NextResponse.redirect(url, 308)
  }

  // Article aliases are handled before middleware by Next's static redirect manifest.
  // Blog pagination: /blog?page=N (N>1) -> noindex,follow (canonical already points to /blog)
  if (pathname === '/blog') {
    const pageParam = request.nextUrl.searchParams.get('page')
    const pageNum = pageParam ? parseInt(pageParam, 10) : 1
    if (Number.isFinite(pageNum) && pageNum > 1) {
      const paged = NextResponse.next()
      paged.headers.set('X-Robots-Tag', 'noindex, follow')
      return paged
    }
  }

  return NextResponse.next()
}

export const config = {
  // Every page path (the trailing-slash rule above applies site-wide); not Next's static assets
  // or files with an extension (robots.txt, sitemap.xml, images) — except under /docs, whose
  // assets, sitemap and downloads all come from the docs origin.
  matcher: ['/docs', '/docs/:path*', '/((?!_next/static|_next/image|.*\\.[a-zA-Z0-9]+$).*)'],
}
