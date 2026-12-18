import { articles, articleTopic } from '@/lib/site/articles'
import { info, stories } from '@/content/pages'
import { seo, Schema } from '@/lib/site/seo'
import Library from '@/components/site/Library'
import { Intro, End } from '@/components/site/Shared'
const p = info('/blog')!
export const metadata = seo(p)
export const revalidate = false
export const dynamic = 'force-static'
export default async function Journal() {
  const posts = await articles()
  const items = posts.map((post) => {
    const { slug, title, category, date, excerpt, readTime } = post
    return {
      slug,
      title,
      category,
      date,
      excerpt,
      readTime,
      art: stories.find((s) => s.path === articleTopic(post))?.art || ('doc' as const),
    }
  })
  return (
    <>
      <Schema
        page={p}
        extra={[
          {
            '@type': 'Blog',
            name: 'Growmax Intelligence',
            url: 'https://www.growmax.io/blog',
            description: p.description,
          },
        ]}
      />
      <Intro
        kicker="Growmax Intelligence"
        title="The wholesale"
        accent="field guide."
        lead="Practical answers for the people who price products, visit buyers, plan stock and keep orders moving."
      />
      <Library items={items} />
      <End />
    </>
  )
}
