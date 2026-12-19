// Read-only. Validate rendered SEO and discovery on the local production build.
import assert from 'node:assert/strict'
import { load } from 'cheerio'
import { BASE_URL } from '../../lib/seo/indexableRoutes'
import {
  evidence,
  factsPath,
  sourceFile,
  resultFile,
  exampleLines,
  subtotalCents,
} from '../../content/evidence'
import { buyerGuides } from '../../content/buyer-guides'
import { cases, kit, archive } from '../../content/quoting-benchmark'
import { plans } from '../../content/pricing'
import type { Article } from '../../lib/site/articles'
import docs from '../../content/docs-paths.json'
import journal from '../../content/published-journal.json'
import anchors from '../../content/journal-anchors.json'
import { review } from '../../lib/site/review'

const origin = process.argv[2] || 'http://127.0.0.1:4874'
assert.ok(origin === BASE_URL || /^http:\/\/127\.0\.0\.1:\d+$/.test(origin))
async function get(path: string) {
  const r = await fetch(origin + path, { redirect: 'manual' })
  assert.equal(r.status, 200, path)
  return r.text()
}
const issues: string[] = []
const portal = 'https://signup.growmaxai.com/'
const signupDestinations = new Set([portal, ...plans.map((p) => portal + '?plan=' + p.name.toLowerCase())])
const downloads = new Set([
  '/ridgeline-enquiry.xlsx',
  '/ridgeline-enquiry.pdf',
  factsPath,
  sourceFile,
  resultFile,
  archive,
  ...cases.map((c) => kit + c.file),
  ...['inputs.json', 'observations.json', 'answers.json', 'catalogue.csv'].map((file) => kit + file),
])
for (const path of downloads) {
  const response = await fetch(origin + path, { redirect: 'manual' })
  assert.equal(response.status, 200, path)
  assert.ok((await response.arrayBuffer()).byteLength > 0, path)
}
const expect = (condition: unknown, why: string) => {
  if (!condition) issues.push(why)
}
const [sitemap, full, compact, articles] = await Promise.all([
  get('/sitemap.xml'),
  get('/llms-full.txt'),
  get('/llms.txt'),
  get('/api/blog'),
])
const monthly = new Map(plans.map((p) => [p.name, p.price]))
function checkRates(path: string, text: string) {
  for (const [, name, amount] of text.matchAll(
    /\b(Solo|Commerce|Growth|Scale) (?:at |is |costs |from |starts at )?(?:US)?\$([\d,]+)\b/g,
  )) {
    expect(monthly.get(name) === Number(amount.replaceAll(',', '')), 'plan price ' + path + ' ' + name)
  }
  expect(
    !/Growmax Enterprise|Growmax (?:starts|starting) (?:from|at) (?:US)?\$(?:199|299)|model cost plus 30%|top up by \$10|try Growmax free|Growmax free trial/i.test(
      text,
    ),
    'obsolete terms ' + path,
  )
}
checkRates('/llms.txt', compact)
checkRates('/llms-full.txt', full)
checkRates('/api/blog', articles)
checkRates('/feed.xml', await get('/feed.xml'))
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => new URL(x[1]).pathname)
const all = new Set(paths)
const docLinks = (s: string) =>
  new Set([...s.matchAll(/\]\(https:\/\/www\.growmax\.io(\/docs\/[^) ]*)\)/g)].map((x) => x[1]))
const long = docLinks(full)
const short = docLinks(compact)
for (const path of docs) {
  expect(long.has(path), 'full docs gap ' + path)
  if (!path.includes('/api/') || /^\/docs\/api\/(graphql|rest)\/$/.test(path))
    expect(short.has(path), 'short docs gap ' + path)
}
const knownDocs = new Set(docs)
const reviews = new Map(journal.map((p) => [p.slug, { title: p.title, ...review(p) }]))
const bySlug = new Map((JSON.parse(articles) as Article[]).map((x) => [x.slug, x]))
const titles = new Set<string>(),
  descriptions = new Set<string>()
let next = 0
async function worker() {
  while (next < paths.length) {
    const path = paths[next++]
    const $ = load(await get(path))
    const title = $('title').text(),
      desc = $('meta[name=description]').attr('content') || ''
    expect($('title').length === 1 && title && !titles.has(title), 'title ' + path)
    expect($('meta[name=description]').length === 1 && desc && !descriptions.has(desc), 'description ' + path)
    titles.add(title)
    descriptions.add(desc)
    expect($('h1').length === 1 && $('h1').text().trim(), 'H1 ' + path)
    expect(
      $('link[rel=canonical]').length === 1 &&
        new URL($('link[rel=canonical]').attr('href') || 'about:blank').href === BASE_URL + path,
      'canonical ' + path,
    )
    expect(!/noindex/.test($('meta[name=robots]').attr('content') || ''), 'robots ' + path)
    for (const section of ['.mast', 'main', 'footer']) {
      const links = $(section + ' a[href^="' + portal + '"]')
      expect(links.length > 0, 'missing signup in ' + section + ' ' + path)
    }
    $('a[data-signup],a[href*="signup.growmax"]').each((_, a) => {
      expect(signupDestinations.has($(a).attr('href') || ''), 'unexpected signup URL ' + path)
    })
    $('main a[href]').each((_, a) => {
      const link = new URL($(a).attr('href')!, BASE_URL + path)
      if (link.origin === BASE_URL && link.pathname === '/demo') {
        expect(
          path === '/sap-integration' && link.search === '?workflow=sap',
          'unexpected demo invitation ' + path,
        )
      }
    })
    if (path.startsWith('/blog/')) {
      $('article img[src^="/journal/"]').each((_, img) => {
        expect(
          Number($(img).attr('width')) > 0 && Number($(img).attr('height')) > 0,
          'article image missing dimensions ' + path,
        )
      })
      const intro = $('article header a[data-signup="article_intro"]')
      const plan = $('article .nextstep a[data-signup="article_plan"]')
      expect(
        intro.length === 1 && plan.length === 1 && intro.attr('href') === plan.attr('href'),
        'article plan ' + path,
      )
    }
    const graph = $('script[type="application/ld+json"]')
      .toArray()
      .flatMap((el) => {
        const o = JSON.parse($(el).text())
        return o['@graph'] || [o]
      })
    expect(
      graph.some((x) => x['@type'] === 'WebPage' || x['@type'] === 'AboutPage'),
      'schema ' + path,
    )
    const mainText = $('body').clone()
    mainText.find('script,style,svg,noscript').remove()
    expect(
      !$('a[href]')
        .toArray()
        .some((a) => /(?:apptino\.com|\/free-trial(?:[/?#]|$))/i.test($(a).attr('href') || '')),
      'retired offer link ' + path,
    )
    const visible = mainText.text().replace(/\s+/g, ' ').trim()
    const meta = $('meta[content]')
      .map((_, n) => $(n).attr('content'))
      .get()
    checkRates(path, [title, ...meta, JSON.stringify(graph), visible].join(' '))
    for (const faq of graph.filter((o) => o['@type'] === 'FAQPage')) {
      for (const q of faq.mainEntity) {
        expect(
          visible.replace(/\s/g, '').includes(q.acceptedAnswer.text.replace(/\s/g, '')),
          'FAQ differs from page ' + path,
        )
      }
    }
    if (path === '/pricing') {
      const offers = graph.flatMap((o) => o.offers || [])
      expect(offers.length === plans.length, 'plan count')
      for (const p of plans) {
        const o = offers.find((o) => o.name === p.name)
        expect(
          o?.price === p.price &&
            o?.priceCurrency === 'USD' &&
            o.description.includes(p.credits + ' AI credits per month'),
          'pricing schema ' + p.name,
        )
      }
    }
    if (evidence[path]) {
      const block = $('#worked-example')
      expect(block.length === 1 && block.text().includes(evidence[path].answer), 'worked example ' + path)
      expect(
        block.find('a[href="' + factsPath + '"]').length === 1 && full.includes(evidence[path].answer),
        'evidence source ' + path,
      )
    }
    const guide = buyerGuides[path]
    if (guide)
      expect($('body').text().includes(guide.answer) && full.includes(guide.answer), 'answer ' + path)
    if (path.startsWith('/blog/')) {
      const slug = path.slice(6),
        a = bySlug.get(slug),
        r = reviews.get(slug)
      expect(
        graph.some(
          (x) => x['@type'] === 'BlogPosting' && x.headline === a?.title && x.description === a?.excerpt,
        ),
        'article ' + path,
      )
      if (r && a && r.answer && r.docs) {
        expect(review(a)?.answer === r.answer && review(a)?.docs === r.docs, 'stored answer ' + path)
        expect(r.title === a.title && $('h1').text() === r.title && a.sections.length > 0, 'version ' + path)
        expect($('.article-answer').text().includes(r.answer) && full.includes(r.answer), 'body ' + path)
        expect(
          $('#growmax-next-steps a[data-signup="article_plan"]').length === 1 &&
            $('article a[data-signup="article_intro"]').length === 1 &&
            !$('article a[href^="/demo"]').length &&
            $('article a[href="' + r.docs + '"]').length > 0,
          'next step ' + path,
        )
      }
      const ids = $('article [id]')
        .map((i, el) => $(el).attr('id'))
        .get()
      expect(new Set(ids).size === ids.length, 'duplicate ID ' + path)
      const saved = (anchors as Record<string, Record<string, string[]>>)[slug]
      for (const id of Object.values(saved ?? {}).flat()) {
        expect($('[id="' + id + '"]').length === 1, 'missing or duplicate legacy section ' + path + '#' + id)
      }
      expect(
        !$('article h2,article h3,article h4')
          .toArray()
          .some((e) => !$(e).text().trim()),
        'empty heading ' + path,
      )
    }
    $('main a[href],article a[href]').each((_, el) => {
      const url = new URL($(el).attr('href')!, BASE_URL + path)
      if (url.origin !== BASE_URL) return
      const dest = url.pathname
      if (dest.startsWith('/docs/')) expect(knownDocs.has(dest), 'doc target ' + path + ' -> ' + dest)
      else if (
        !downloads.has(dest) &&
        !all.has(dest) &&
        !/^\/(minori\/|feed\.xml|signup|blog\/page\/)/.test(dest)
      )
        issues.push('path ' + path + ' -> ' + dest)
    })
  }
}
const facts = JSON.parse(await get(factsPath))
assert.equal(facts.workedExamples.length, 5)
assert.equal(facts.sampleQuote.subtotalCents, subtotalCents)
assert.equal(subtotalCents, 61440)
assert.deepEqual(
  facts.pricing.plans.map((p: { price: number }) => p.price),
  plans.map((p) => p.price),
)
const [input, output, coded] = await Promise.all(
  [sourceFile, resultFile, '/ridgeline-codes.csv'].map((path) => get(path)),
)
for (const [i, line] of exampleLines.entries()) {
  assert.equal(input.split(/\r?\n/)[i + 1].split(',').at(-1), String(line.quantity))
  assert.equal(coded.split(/\r?\n/)[i + 1], line.sku + ',' + line.quantity)
  assert.equal(
    output.split(/\r?\n/)[i + 1],
    [
      line.sku,
      line.item,
      line.quantity,
      (line.unitCents / 100).toFixed(2),
      (line.lineCents / 100).toFixed(2),
    ].join(','),
  )
}
await Promise.all(Array.from({ length: 4 }, worker))
console.log({
  pages: all.size,
  uniqueTitles: titles.size,
  uniqueDescriptions: descriptions.size,
  articles: bySlug.size,
  fullDocs: docs.filter((x) => long.has(x)).length,
  shortDocs: docs.filter((x) => short.has(x)).length,
  issues: issues.length,
})
if (issues.length) {
  console.error(issues.join('\n'))
  process.exitCode = 1
}
