import type { Metadata } from 'next'
import { BASE_URL } from '@/lib/seo/indexableRoutes'
import { info } from '@/content/pages'
export type PageInfo = { path: string; title: string; description: string; label?: string }
export const graphImage = {
  url: '/always/share.png',
  width: 1200,
  height: 630,
  alt: 'Growmax connects distributors and buyers',
}
export function seo(
  p: PageInfo,
  article?: { createdAt: string; updatedAt: string; author: string },
): Metadata {
  const url = BASE_URL + p.path
  const title = p.title.includes('Growmax') ? p.title : p.title + ' | Growmax'
  const description = p.description
  return {
    title,
    description,
    alternates: { canonical: url, types: { 'application/rss+xml': '/feed.xml' } },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Growmax',
      images: [graphImage],
      ...(article
        ? {
            type: 'article' as const,
            publishedTime: article.createdAt,
            modifiedTime: article.updatedAt,
            authors: [article.author],
          }
        : { type: 'website' as const }),
    },
    twitter: { card: 'summary_large_image', title, description, images: [graphImage.url] },
    robots: {
      index: true,
      follow: true,
      googleBot: { 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
  }
}
type Graph = Record<string, unknown>
export function JsonLd({ items }: { items: Graph[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': items }).replace(
          /</g,
          '\\u003c',
        ),
      }}
    />
  )
}
export const identity = { '@id': BASE_URL + '/#company' }
export const organization = {
  ...identity,
  '@type': 'Organization',
  name: 'Growmax',
  url: BASE_URL + '/',
  logo: BASE_URL + '/logo-color.png',
  description: 'Growmax makes AI sales and commerce software for distributors and manufacturers.',
}
export function Schema({
  page,
  parent,
  faqs = [],
  extra = [],
}: {
  page: PageInfo
  parent?: string
  faqs?: string[][]
  extra?: Graph[]
}) {
  const url = BASE_URL + page.path
  const list = [info('/')!, ...(parent ? [info(parent)!] : []), page].filter(Boolean)
  const data: Graph[] = [
    {
      '@type': page.path === '/company/about' ? 'AboutPage' : 'WebPage',
      '@id': url + '#page',
      name: page.title,
      description: page.description,
      url,
      isPartOf: { '@id': BASE_URL + '/#website' },
      publisher: identity,
    },
  ]
  if (page.path !== '/')
    data.push({
      '@type': 'BreadcrumbList',
      itemListElement: list.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.label || p.title,
        item: BASE_URL + p.path,
      })),
    })
  if (faqs.length)
    data.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    })
  return <JsonLd items={[...data, ...extra]} />
}
