import { answerId, bodySections, nextId, review } from '@/lib/site/review'
import { guideTest } from '@/content/guide-tests'
import anchorMap from '@/content/journal-anchors.json'
import { notFound } from 'next/navigation'
import { articles, findArticle, articleTopic, type Article } from '@/lib/site/articles'
import { seo, Schema, identity } from '@/lib/site/seo'
import { BASE_URL } from '@/lib/seo/indexableRoutes'
import { Crumb } from '@/components/site/Shared'
import { info } from '@/content/pages'
import { ArrowRight } from 'lucide-react'
import { signupIntent } from '@/lib/site/intent'
import { TopicSignup } from '@/components/site/Signup'
import PlanChoice from '@/components/site/PlanChoice'
export const revalidate = false
type Props = { params: Promise<{ slug: string }> }
const details = (p: Article) => ({ title: p.title, description: p.excerpt, path: '/blog/' + p.slug })
export async function generateStaticParams() {
  return (await articles()).map(({ slug }) => ({ slug }))
}
export async function generateMetadata({ params }: Props) {
  const a = await findArticle((await params).slug)
  const guide = a && guideTest(a)
  if (a) return seo(guide ? { ...details(a), title: guide.title, description: guide.description } : details(a), a)
  return { title: 'Article not found | Growmax', robots: { index: false } }
}
export default async function Post({ params }: Props) {
  const { slug } = await params
  const a = await findArticle(slug)
  if (!a) notFound()
  const url = BASE_URL + '/blog/' + slug,
    revision = review(a),
    path = articleTopic(a),
    intent = signupIntent(path),
    destination = info(path)!
  const related = (await articles()).filter(
    (b) =>
      b.slug !== slug &&
      (b.category === a.category || path === articleTopic(b) || a.relatedSlugs.includes(b.slug)),
  )
  const score = (b: Article) =>
    Number(a.relatedSlugs.includes(b.slug)) * 4 +
    Number(path === articleTopic(b)) * 2 +
    Number(a.category === b.category)
  related.sort((x, y) => score(y) - score(x) || x.slug.localeCompare(y.slug))
  const sections = bodySections(a)
  const guide = guideTest(a)
  // Preserve inbound fragment links to retired headings, without restoring outdated claims.
  const ids = new Set(a.sections.map((s) => s.headingId))
  const aliases = (anchorMap as Record<string, Record<string, string[]>>)[slug] ?? {}
  const anchors = (target: string) =>
    (aliases[target] ?? [])
      .filter((id) => !ids.has(id))
      .map((id) => <span aria-hidden="true" id={id} key={id} />)
  return (
    <>
      <Schema
        page={details(a)}
        parent="/blog"
        extra={[
          {
            '@type': 'BlogPosting',
            '@id': url + '#article',
            headline: a.title,
            inLanguage: 'en',
            ...(revision && { abstract: revision.answer, isRelatedTo: BASE_URL + revision.docs }),
            description: a.excerpt,
            mainEntityOfPage: url,
            url,
            author: { '@type': a.author.includes('Team') ? 'Organization' : 'Person', name: a.author },
            publisher: identity,
            datePublished: a.createdAt,
            dateModified: a.updatedAt,
            image: BASE_URL + '/always/share.png',
            articleSection: a.category,
          },
        ]}
      />
      <article className="shell post">
        <header>
          <Crumb parent="/blog" label={a.category} />
          <h1>{a.title}</h1>
          {revision ? (
            <div className="article-answer" id={answerId}>
              {anchors(answerId)}
              <h2>{revision.question}</h2>
              <p>{revision.answer}</p>
            </div>
          ) : (
            <p className="lead">{a.excerpt}</p>
          )}
          <div className="byline">
            {a.author} <span>·</span> <time dateTime={a.createdAt}>{a.date}</time>
            {a.readTime && ' · ' + a.readTime}
          </div>
          <div className="reader-start">
            <TopicSignup place="article_intro" plan={intent.plan.name} />
            <a href={destination.path}>
              {destination.label} <ArrowRight />
            </a>
          </div>
        </header>
        <div className="post-grid">
          <aside>
            <div>
              <b>In this article</b>
              {sections
                .filter((s) => s.headingId && s.heading)
                .map((s, i) => (
                  <a href={'#' + s.headingId} key={i}>
                    {s.heading}
                  </a>
                ))}
              <a className="readnext" href={destination.path}>
                {revision?.label ?? 'Explore ' + destination.label} <ArrowRight />
              </a>
            </div>
          </aside>
          <div className="prose">
            {sections.map((s, i) => (
              <section key={i} id={s.headingId || 'section-' + i}>
                {anchors(s.headingId)}
                {s.heading && <h2>{s.heading}</h2>}
                <div dangerouslySetInnerHTML={{ __html: s.content }} />
                {i === 0 && guide && (
                  <div className="guide-test">
                    <h3>{guide.question}</h3>
                    <p>{guide.example}</p>
                    <div>
                      {guide.links.map(([href, label]) => (
                        <a href={href} key={href}>
                          {label} <ArrowRight aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            ))}
            <div className="nextstep" id={revision ? nextId : undefined}>
              {anchors(nextId)}
              {!related.length && anchors('related')}
              <div className="reader-kicker">In your Growmax workspace</div>
              <h2>{intent.title}</h2>
              <p>{intent.detail}</p>
              <PlanChoice initial={intent.plan.name} place="article_plan" />
              <div className="article-actions">
                <a href={destination.path}>
                  {destination.label} <ArrowRight />
                </a>
                {revision && (
                  <a href={revision.docs}>
                    Read the setup guide <ArrowRight />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="related shell">
          {anchors('related')}
          <h2>Keep reading</h2>
          <div>
            {related.slice(0, 3).map((r) => (
              <a key={r.slug} href={'/blog/' + r.slug}>
                {r.title}
                <ArrowRight />
              </a>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
