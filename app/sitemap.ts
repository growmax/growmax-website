import type { MetadataRoute } from 'next'
import { evidence, reviewedOn } from '@/content/evidence'
import { articles } from '@/lib/site/articles'
import { BASE_URL, indexableRoutes } from '@/lib/seo/indexableRoutes'
export const revalidate = false
export const dynamic = 'force-static'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    ...indexableRoutes.map((p) => ({
      ...p,
      url: BASE_URL + p.url,
      ...(evidence[p.url] || p.url === '/pricing' || p.url === '/comparisons/zoho-commerce-alternatives'
        ? { lastModified: reviewedOn }
        : {}),
    })),
    ...(await articles()).map((p) => ({
      url: BASE_URL + '/blog/' + p.slug,
      lastModified: new Date(p.updatedAt),
    })),
  ]
}
