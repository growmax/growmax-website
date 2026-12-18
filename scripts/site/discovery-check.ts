// Run after the website build starts: node_modules/.bin/tsx scripts/site/discovery-check.ts
import assert from 'node:assert/strict'
import { load } from 'cheerio'
import { benchmarkPath, summary, archive, kit } from '../../content/quoting-benchmark'
import { evidence, factsPath, sourceFile, resultFile, subtotalCents } from '../../content/evidence'
import { features } from '../../content/features'
import { approvalFAQ, priceFAQ } from '../../content/featurePages'
import { testsByVendor } from '../../content/comparisons'
import { homeQuestions, hubQuestions, pages, stories } from '../../content/pages'
import { plans, pricingFAQ, packTerms, quoteTerms, rates } from '../../content/pricing'
import { sapFaqs } from '../../content/proof'
import { BASE_URL } from '../../lib/seo/indexableRoutes'
import type { Article } from '../../lib/site/articles'

const origin = process.argv[2] ?? 'http://127.0.0.1:4820'
async function read(path: string, type: string) {
  const response = await fetch(new URL(path, origin), { redirect: 'manual' })
  assert.equal(response.status, 200, path)
  assert.equal(response.headers.get('content-type')?.split(';')[0], type, path)
  return response.text()
}

const [xml, robots, compact, full, blog] = await Promise.all([
  read('/sitemap.xml', 'application/xml'),
  read('/robots.txt', 'text/plain'),
  read('/llms.txt', 'text/plain'),
  read('/llms-full.txt', 'text/plain'),
  read('/api/blog', 'application/json'),
])

const posts: Article[] = JSON.parse(blog)
assert.ok(posts.length && posts.every((p) => p.published), 'Published articles missing')
const expected = [...pages.map((p) => p.path), ...posts.map((p) => '/blog/' + p.slug)].map(
  (path) => BASE_URL + path,
)
assert.equal(new Set(expected).size, expected.length, 'Duplicate published URL')
const $ = load(xml, { xml: true })
assert.equal($('urlset').attr('xmlns'), 'http://www.sitemaps.org/schemas/sitemap/0.9')
const records = new Map<string, string>()
$('urlset > url').each((_, url) => {
  const loc = $(url).find('loc').text()
  assert.ok(!records.has(loc), 'Duplicate sitemap URL ' + loc)
  records.set(loc, $(url).find('lastmod').text())
})
assert.deepEqual(new Set(records.keys()), new Set(expected), 'Sitemap differs from the published site')
for (const post of posts)
  assert.equal(
    records.get(BASE_URL + '/blog/' + post.slug),
    new Date(post.updatedAt).toISOString(),
    post.slug,
  )

for (const path of ['/sitemap.xml', '/docs/sitemap.xml']) {
  assert.ok(robots.includes('Sitemap: ' + BASE_URL + path), path)
  for (const text of [compact, full]) assert.ok(text.includes('](' + BASE_URL + path + ')'), path)
}
for (const agent of [
  '*',
  'Googlebot',
  'bingbot',
  'OAI-SearchBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'GrokBot',
]) {
  const group = robots.split(/\n\n+/).find((section) => section.split('\n').includes('User-Agent: ' + agent))
  assert.ok(group, agent)
  const rules = group.split('\n').filter((rule) => !rule.startsWith('User-Agent: '))
  assert.deepEqual(rules, ['Allow: /', 'Disallow: /admin', 'Disallow: /api/'], agent)
}

const links = (text: string) => [...text.matchAll(/^- \[.+?\]\((https:\/\/[^\s)]+)\)/gm)].map((hit) => hit[1])
const shortUrls = links(compact)
const longUrls = links(full)
const downloads = new Set([factsPath, sourceFile, resultFile].map((path) => BASE_URL + path))
for (const url of downloads) {
  assert.ok(shortUrls.includes(url) && longUrls.includes(url))
  const data = await read(new URL(url).pathname, url.endsWith('.json') ? 'application/json' : 'text/csv')
  if (url.endsWith('.json')) {
    const facts = JSON.parse(data)
    assert.equal(facts.sampleQuote.subtotalCents, subtotalCents)
    assert.deepEqual(facts.pricing.minoriCreditsPerCompletedTask, Object.fromEntries(rates))
    assert.equal(facts.workedExamples.length, Object.keys(evidence).length)
  } else assert.ok(data.trim().split('\n').length >= 4)
}
for (const path of Object.keys(evidence)) {
  const url = BASE_URL + path + '#worked-example'
  assert.ok(records.has(BASE_URL + path) && shortUrls.includes(url) && longUrls.includes(url))
  assert.equal(load(await read(path, 'text/html'))('#worked-example').length, 1)
}
assert.equal(new Set(shortUrls).size, shortUrls.length, 'Duplicate in llms.txt')
assert.ok(compact.includes('](' + BASE_URL + '/llms-full.txt)'))
assert.ok(full.includes('](' + BASE_URL + '/llms.txt)'))
assert.ok(compact.length < full.length)
for (const line of compact.split('\n## ').slice(1)) {
  const [heading, ...rest] = line.split('\n')
  const items = rest.filter(Boolean)
  assert.ok(
    items.length && items.every((item) => /^- \[.+\]\(https:\/\/[^\s)]+\)(: .+)?$/.test(item)),
    heading,
  )
}

for (const [name, text, urls] of [
  ['llms.txt', compact, shortUrls],
  ['llms-full.txt', full, longUrls],
] as const) {
  assert.ok(text.startsWith('# Growmax\n\n> ') && text.includes('Minori'), name)
  assert.ok(
    !/\bARC\b|Growmax Enterprise|Enterprise plan|localhost|127\.0\.0\.1|apps\/api\/src/.test(text),
    name,
  )
  assert.ok(text.includes(quoteTerms) && text.includes(packTerms), name + ' credit terms')
  assert.ok(
    !/\$0\.01 of metered usage|Top up by \$10|bonus credit respectively/.test(text),
    name + ' outdated rates',
  )
  for (const [task, fee] of rates)
    assert.ok(
      text.includes(task + ' · ' + fee + (fee === 1 ? ' credit' : ' credits') + ' each'),
      name + ' ' + task,
    )
  assert.ok(text.includes(summary) && urls.includes(BASE_URL + benchmarkPath))
  const benchmarkDownloads = [archive, ...['inputs', 'observations', 'answers'].map((n) => kit + n + '.json')]
  for (const file of benchmarkDownloads) assert.ok(urls.includes(BASE_URL + file))
  const listed = new Set(urls)
  for (const url of expected) assert.ok(listed.has(url), name + ' missing ' + url)
  for (const url of listed) {
    const { origin, pathname } = new URL(url)
    if (origin !== BASE_URL || pathname.startsWith('/docs/')) continue
    assert.ok(
      records.has(url) ||
        downloads.has(url) ||
        benchmarkDownloads.includes(url.slice(BASE_URL.length)) ||
        (Object.hasOwn(evidence, pathname) && url === BASE_URL + pathname + '#worked-example') ||
        ['/llms.txt', '/llms-full.txt', '/feed.xml', '/sitemap.xml'].includes(pathname),
      name + ' stale ' + url,
    )
  }
  for (const plan of plans) {
    const target =
      (process.env.NEXT_PUBLIC_GROWMAX_UAT === '1'
        ? 'https://signup.growmax.dev/?plan='
        : 'https://signup.growmaxai.com/?plan=') + plan.name.toLowerCase()
    const line = text.split('\n').find((row) => row.startsWith('- [' + plan.name + '](' + target + ')'))
    assert.ok(
      line?.includes('US$' + plan.price.toLocaleString('en-US')) &&
        line.includes(plan.credits.toLocaleString('en-US') + ' AI credits'),
      name + ' ' + plan.name,
    )
  }
}
for (const [, title, body, path] of features) {
  assert.ok(full.includes('[' + title + '](' + BASE_URL + path + ')'), title)
  assert.ok(full.includes(body), title)
}
for (const [q, a] of [
  ...priceFAQ,
  ...approvalFAQ,
  ...sapFaqs,
  ...pricingFAQ,
  ...homeQuestions,
  ...Object.values(hubQuestions).flat(),
  ...Object.values(testsByVendor).flatMap((v) => v.questions),
  ...stories.flatMap((s) => s.faqs),
])
  assert.ok(full.includes('**' + q + '** ' + a), q)
for (const post of posts)
  for (const section of post.sections)
    if (section.heading)
      assert.ok(full.includes('#### ' + section.heading.replace(/\s+/g, ' ').trim()), post.slug)

const docs = shortUrls.filter((url) => url.startsWith(BASE_URL + '/docs/') && !url.endsWith('sitemap.xml'))
assert.ok(docs.length > 1 && docs.every((url) => longUrls.includes(url)), 'Missing documentation guides')
console.log({
  sitemap: records.size,
  pages: pages.length,
  articles: posts.length,
  docs: docs.length,
  features: features.length,
  compactBytes: Buffer.byteLength(compact),
  fullBytes: Buffer.byteLength(full),
})
