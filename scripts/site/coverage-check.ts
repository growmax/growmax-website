// Run against a local production build. Live checks sample the docs redirects.
import assert from 'node:assert/strict'
import { load } from 'cheerio'
import { guideTest } from '../../content/guide-tests'
import paths from '../../content/docs-paths.json'
import journal from '../../content/published-journal.json'
import { BASE_URL } from '../../lib/seo/indexableRoutes'

const base = process.argv[2] || 'http://127.0.0.1:4944'
const local = /^http:\/\/127\.0\.0\.1:\d+$/.test(base)
assert.ok(local || base === BASE_URL)
const read = (path: string) => fetch(base + path, { redirect: 'manual', signal: AbortSignal.timeout(20000) })
const destinations = new Set(paths)
const priority = ['/b2b-pricing', '/order-approvals', '/quote-management', '/ai-quoting/benchmark']
const home = load(await (await read('/')).text())
for (const page of priority) assert.ok(home('a[href="' + page + '"]').length, page)
const redirects = new Map([
  ['/blog/just-in-', '/blog/just-in-time-inventory-jit'],
  ['/blog/just-in-time-inventory-', '/blog/just-in-time-inventory-jit'],
  ['/docs/api/rest/growmax-arc-service-api/', '/docs/api/rest/'],
])
for (const path of [
  'types/enums/bid-desk-answer-status',
  'types/enums/bid-catch-up-status',
  'types/objects/bid-desk-answer',
  'operations/queries/bid-desk-recent-answers',
]) {
  for (const slash of ['', '/'])
    redirects.set('/docs/api/graphql/' + path + slash, '/docs/developers/graphql/bid-desk/')
}
let checked = 0
for (const [i, path] of paths.entries()) {
  assert.ok(path.startsWith('/docs/') && path.endsWith('/'))
  if (local || i % 173 === 0) redirects.set(path.slice(0, -1), path)
}
const jobs = [...redirects]
let index = 0
await Promise.all(
  Array.from({ length: local ? 10 : 3 }, async () => {
    while (index < jobs.length) {
      const [path, target] = jobs[index++]
      const response = await read(path + '?utm_source=coverage&ref=guide')
      assert.equal(response.status, 308, path)
      const loc = new URL(response.headers.get('location')!, base)
      if (!local) assert.equal(loc.origin, base)
      assert.equal(loc.pathname, target, path)
      assert.equal(loc.searchParams.get('utm_source'), 'coverage', path)
      assert.equal(loc.searchParams.get('ref'), 'guide', path)
      if (target.startsWith('/docs')) assert.ok(destinations.has(target))
      await response.body?.cancel()
      checked++
    }
  }),
)
let examples = 0
for (const a of journal) {
  const test = guideTest(a)
  if (!test) continue
  assert.equal(guideTest({ ...a, title: 'Updated by editor' }), undefined)
  const response = await read('/blog/' + a.slug)
  assert.equal(response.status, 200)
  const $ = load(await response.text())
  assert.equal($('h1').text(), a.title)
  assert.equal($('title').text(), test.title + ' | Growmax')
  assert.equal($('meta[name=description]').attr('content'), test.description)
  assert.equal($('.guide-test h3').text(), test.question)
  assert.deepEqual(
    $('.guide-test a')
      .map((_, el) => $(el).attr('href'))
      .get(),
    test.links.map(([p]) => p),
  )
  examples++
}
assert.equal(examples, 9)
console.log({ checked, examples, priority: priority.length })
