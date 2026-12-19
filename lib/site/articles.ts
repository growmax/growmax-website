import 'server-only'
import sanitize from 'sanitize-html'
import { signupUrl } from './signup'
import { guideLastModified } from '@/content/guide-tests'
import { review } from './review'
import { cache } from 'react'
import journal from '@/content/published-journal.json'
import media from '@/content/media.json'
// The archived journal images are all 1344 × 768. Reserve their space before
// lazy loading so following an article link cannot move the signup controls.
const journalImages = new Set<string>(Object.values(media))

export type Article = {
  id: number
  slug: string
  title: string
  category: string
  author: string
  authorTeam: string
  excerpt: string
  date: string
  createdAt: string
  updatedAt: string
  readTime: string
  published: boolean
  relatedSlugs: string[]
  sections: { heading: string; headingId: string; content: string }[]
}
type Doc = Article & { sourceId?: number; publishedAt: string; sourceUpdatedAt?: string; _status: string }
function clean(html: string) {
  const safe = sanitize(html || '', {
    allowedTags: [...sanitize.defaults.allowedTags, 'img'].filter((t) => t !== 'h1'),
    allowedAttributes: {
      a: ['href', 'title', 'rel'],
      img: ['src', 'alt', 'width', 'height', 'loading', 'decoding'],
      th: ['scope', 'colspan'],
      td: ['colspan', 'rowspan'],
      '*': ['id'],
    },
    allowedSchemes: ['mailto', 'http', 'https'],
    allowProtocolRelative: false,
    transformTags: {
      img: (tagName, a) => {
        const src = (media as Record<string, string>)[a.src] || a.src
        return {
          tagName,
          attribs: {
            ...(journalImages.has(src) ? { width: '1344', height: '768' } : {}),
            ...a,
            src,
            loading: 'lazy',
            decoding: 'async',
          },
        }
      },
      a: (tagName, a) => ({
        tagName,
        attribs: {
          ...a,
          href: (a.href || '')
            .replace(/^https?:\/\/(?:www\.)?growmax\.io\//, '/')
            .replace(/^\/enterprise$/, '/revenue-platform')
            .replace(/^\/arc$/, '/revenue-platform'),
          rel: 'noopener',
        },
      }),
    },
  })
  // The four archived invitations are part of the article HTML in Payload.
  // Update both the cached export and published copy at render time, after sanitizing.
  return safe
    .replace(
      /Bring that order to a <a href="\/demo"[^>]*>Growmax demo<\/a>/g,
      'Check those fields in the <a href="/sap-integration#sample-order">SAP order example</a>',
    )
    .replace(
      /(or )?<a href="\/demo"[^>]*>(?:book a demo|request a demo)<\/a>/gi,
      (_, conjunction) =>
        (conjunction ?? '') +
        '<a href="' +
        signupUrl() +
        '">' +
        (conjunction ? 'sign' : 'Sign') +
        ' up for Growmax</a>',
    )
}
// A worked example shipped on the public site can postdate the CMS revision.
function publishedPage(post: Article): Article {
  return { ...post, updatedAt: new Date(guideLastModified(post)).toISOString() }
}
function article(d: Doc): Article {
  return {
    id: d.sourceId ?? d.id,
    slug: d.slug,
    title: d.title,
    category: d.category,
    author: d.author,
    authorTeam: d.authorTeam || '',
    date: d.date,
    readTime: d.readTime || '',
    excerpt: d.excerpt,
    createdAt: d.publishedAt,
    updatedAt: d.sourceUpdatedAt || d.updatedAt,
    published: true,
    relatedSlugs: d.relatedSlugs || [],
    sections: d.sections.map((s) => ({
      heading: s.heading || '',
      headingId: s.headingId || '',
      content: clean(s.content),
    })),
  }
}
async function get(page = 1, slug?: string, summary = false) {
  const base = process.env.GROWMAX_CMS_URL
  if (process.env.VERCEL_ENV === 'production' && (!base || !process.env.GROWMAX_READ_SECRET))
    throw Error('Missing journal configuration for production')
  if (!base) {
    const published = journal as Article[]
    const items = slug ? published.filter((p) => p.slug === slug) : published
    return {
      docs: items.map((p) => ({
        ...p,
        sections: summary ? [] : p.sections.map((s) => ({ ...s, content: clean(s.content) })),
      })).map(publishedPage),
      more: false,
      total: items.length,
    }
  }
  const url = new URL('/api/posts', base)
  url.searchParams.set('where[_status][equals]', 'published')
  url.searchParams.set('sort', '-publishedAt,slug')
  url.searchParams.set('limit', slug ? '1' : summary ? '200' : '40')
  url.searchParams.set('page', String(page))
  url.searchParams.set('depth', '0')
  if (slug) url.searchParams.set('where[slug][equals]', slug)
  if (summary) url.searchParams.set('select[sections]', 'false')
  const key = process.env.GROWMAX_READ_SECRET
  const result = await fetch(url, {
    headers: key ? { authorization: 'Bearer ' + key } : {},
    redirect: 'error',
    cache: 'force-cache',
    next: { revalidate: false, tags: ['articles'] },
    signal: AbortSignal.timeout(12000),
  })
  if (!result.ok) throw Error('Published articles unavailable (' + result.status + ')')
  const data = (await result.json()) as { docs: Doc[]; hasNextPage: boolean; totalDocs: number }
  return {
    docs: data.docs
      .filter((d) => d._status === 'published')
      .map((d) => publishedPage(article({ ...d, sections: d.sections || [] }))),
    more: data.hasNextPage,
    total: data.totalDocs,
  }
}
export const articles = cache(async (full = false) => {
  let page = 1
  const all: Article[] = []
  for (;;) {
    const data = await get(page++, undefined, !full)
    all.push(...data.docs)
    if (!data.docs.length || all.length > data.total || new Set(all.map((p) => p.slug)).size !== all.length)
      throw Error('Incomplete or duplicated journal page')
    if (!data.more) {
      if (all.length !== data.total) throw Error('Published article count mismatch')
      break
    }
  }
  if (!all.length) throw Error('Refusing to publish an empty journal.')
  return all
})
export const findArticle = cache(async (slug: string) => {
  // Resolve misses from the same cached index as the sitemap. A crawler cannot trigger
  // arbitrary requests to the editor with fabricated blog slugs.
  if (!/^[a-z0-9-]+$/.test(slug) || !(await articles()).some((p) => p.slug === slug)) return
  const post = (await get(1, slug)).docs[0]
  if (!post || post.slug !== slug) throw Error('Published article unavailable')
  return post
})
// Listing queries omit the section bodies. Use the last exported topic for related
// links only, never to replace the editor's title, answer or article body.
const savedTopics = new Map(journal.map((p) => [p.slug, { title: p.title, path: review(p)?.path }]))
export const articleTopic = (a: Article) => {
  const saved = savedTopics.get(a.slug)
  const exact = a.sections.length ? review(a)?.path : saved?.title === a.title ? saved.path : undefined
  return exact ?? topic(a.title)
}
export const topic = (s: string) => {
  if (/\bSAP\b/i.test(s)) return '/sap-integration'
  if (/order booking/i.test(s)) return '/sales-order-booking-app'
  if (/quote management|quotation/i.test(s)) return '/quote-management'
  if (/invoic|collections/i.test(s)) return '/invoicing-and-collections'
  if (/ecommerce for distributors/i.test(s)) return '/b2b-ecommerce-for-distributors'
  if (/ecommerce for manufacturers/i.test(s)) return '/b2b-ecommerce-for-manufacturers'
  if (/spare|aftermarket|vehicle|equipment|car parts/i.test(s)) return '/solutions/spare-parts-ecommerce'
  if (/purchas|procurement|replenish/i.test(s)) return '/purchase-order-management'
  if (/inventory|stock|warehouse|jit/i.test(s)) return '/inventory-management'
  if (/dealers?|portal|channel partner/i.test(s)) return '/dealer-portal-software'
  if (/quot|rfq|cpq/i.test(s)) return '/ai-quoting'
  if (/mobile|field|rep app|order taking|fmcg|direct store/i.test(s)) return '/sales-rep-app'
  if (/marketing|retention|cross.sell/i.test(s)) return '/ai-teammates/marketing'
  if (/\bai\b|machine learning|agent/i.test(s)) return '/minori-ai'
  return '/b2b-ecommerce'
}
