import { articles } from '@/lib/site/articles'
import { BASE_URL } from '@/lib/seo/indexableRoutes'
const xml = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
export const revalidate = false
export const dynamic = 'force-static'
export async function GET() {
  const items = (await articles()).slice(0, 40).map((a) => {
    const url = BASE_URL + '/blog/' + a.slug
    return (
      '<item><title>' +
      xml(a.title) +
      '</title><link>' +
      url +
      '</link><guid>' +
      url +
      '</guid><description>' +
      xml(a.excerpt) +
      '</description><pubDate>' +
      new Date(a.createdAt).toUTCString() +
      '</pubDate></item>'
    )
  })
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Growmax Intelligence</title><link>' +
      BASE_URL +
      '/blog</link><description>Wholesale, AI sales and B2B commerce</description>' +
      items.join('') +
      '</channel></rss>',
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  )
}
