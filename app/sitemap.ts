import type { MetadataRoute } from 'next'
import { benchmarkPath, testedOn } from '@/content/quoting-benchmark'
import { evidence, reviewedOn } from '@/content/evidence'
import { guideRelease } from '@/content/guide-tests'
import { articles } from '@/lib/site/articles'
import { BASE_URL, indexableRoutes } from '@/lib/seo/indexableRoutes'
export const revalidate = false
export const dynamic = 'force-static'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    ...indexableRoutes.map((p) => ({
      ...p,
      url: BASE_URL + p.url,
      ...(p.url === '/'
        ? { lastModified: guideRelease }
        : p.url === benchmarkPath
          ? { lastModified: testedOn }
          : evidence[p.url] || p.url === '/pricing' || p.url === '/comparisons/zoho-commerce-alternatives'
            ? { lastModified: reviewedOn }
            : {}),
    })),
    ...(await articles()).map((p) => ({
      url: BASE_URL + '/blog/' + p.slug,
      lastModified: new Date(p.updatedAt),
    })),
  ]
}
