import { after } from 'next/server'
import { articles } from '@/lib/site/articles'
import { notifySearch } from '@/lib/seo/indexnow'
import { revalidatePath, revalidateTag } from 'next/cache'
import { authorized } from '@/lib/site/authorize'
import { preview } from '@/lib/site/preview'

// A single tag covers the cached index, all article pages, RSS, sitemap and both AI guides.
export function POST(request: Request) {
  if (preview || !authorized(request, process.env.GROWMAX_PUBLISH_SECRET))
    return new Response(null, { status: 401 })
  revalidateTag('articles')
  // Also expire the route outputs created by the static build, including cached 404s for new slugs.
  for (const path of ['/blog', '/sitemap.xml', '/llms.txt', '/llms-full.txt', '/feed.xml', '/api/blog'])
    revalidatePath(path)
  revalidatePath('/blog/[slug]', 'page')
  // The authenticated Payload hook runs after commit. Send only recently published public URLs.
  if (process.env.VERCEL_ENV === 'production')
    after(async () => {
      try {
        const now = Date.now()
        const recent = (await articles()).filter((post) => {
          const age = now - Date.parse(post.updatedAt)
          return post.published && /^[a-z0-9-]+$/.test(post.slug) && age >= 0 && age <= 5 * 60 * 1000
        })
        if (recent.length > 0 && recent.length <= 12) {
          const status = await notifySearch(['/blog', ...recent.map((post) => '/blog/' + post.slug)])
          console.info('IndexNow article update', status, recent.length)
        }
      } catch {
        console.warn('IndexNow update failed. Check the publication date and discovery endpoint.')
      }
    })
  return Response.json({ refreshed: true }, { headers: { 'Cache-Control': 'no-store' } })
}
