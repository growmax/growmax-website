// Run with NODE_OPTIONS=--conditions=react-server node_modules/.bin/tsx scripts/site/journal-check.ts
// Exercise the actual Payload reader against local published records, including an editor revision.
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import type { Article } from '../../lib/site/articles'
import { bodySections, review } from '../../lib/site/review'
import snapshot from '../../content/published-journal.json'

// Next aliases server-only to its empty package in the React server runtime.
assert(
  process.execArgv.includes('--conditions=react-server') ||
    process.env.NODE_OPTIONS?.includes('--conditions=react-server'),
)
const alias = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier === 'server-only' ? 'next/dist/compiled/server-only/empty.js' : specifier, context)
  },
})
const { articles, findArticle } = await import('../../lib/site/articles')
alias.deregister()
delete process.env.GROWMAX_CMS_URL
const local = await articles(true)
const bySlug = new Map(local.map((a) => [a.slug, a]))
const docs = snapshot.map(({ id, createdAt, ...p }) => ({
  ...p,
  sourceId: id,
  publishedAt: createdAt,
  sourceUpdatedAt: null,
  _status: 'published',
}))
process.env.GROWMAX_CMS_URL = 'http://127.0.0.1:4781'
process.env.GROWMAX_READ_SECRET = 'mock'
globalThis.fetch = async (target) => {
  const url = new URL(String(target))
  assert.equal(url.origin, process.env.GROWMAX_CMS_URL)
  const q = url.searchParams
  assert.equal(q.get('where[_status][equals]'), 'published')
  const slug = q.get('where[slug][equals]')
  const offset = (Number(q.get('page')) - 1) * Number(q.get('limit'))
  const rows = slug ? docs.filter((d) => d.slug === slug) : docs
  const batch = rows.slice(offset, offset + Number(q.get('limit')))
  const summaries = q.get('select[sections]') === 'false'
  return Response.json({
    docs: batch.map((r) => (summaries ? { ...r, sections: undefined } : r)),
    hasNextPage: offset + batch.length < rows.length,
    totalDocs: rows.length,
  })
}
const hosted = await articles(true)
assert.equal(hosted.length, snapshot.length)
let guides = 0
for (const row of hosted) {
  const p = bySlug.get(row.slug)
  assert.deepEqual(row, p, row.slug)
  const guide = review(row)
  const expected = snapshot.find((s) => s.slug === row.slug)!
  // The archive is immutable. Only these historical invitations and the
  // intrinsic dimensions of journal images may differ in public HTML.
  const sections = expected.sections.map((section) => ({
    ...section,
    content: section.content
      .replaceAll('<img src="/journal/', '<img width="1344" height="768" src="/journal/')
      .replace(
        '<a href="/demo" rel="noopener">book a demo</a>',
        '<a href="https://signup.growmaxai.com/">sign up for Growmax</a>',
      )
      .replace(
        '<a href="/demo" rel="noopener">Book a demo</a>',
        '<a href="https://signup.growmaxai.com/">Sign up for Growmax</a>',
      )
      .replace(
        '<a href="/demo" rel="noopener">Request a Demo</a>',
        '<a href="https://signup.growmaxai.com/">sign up for Growmax</a>',
      )
      .replace(
        'Bring that order to a <a href="/demo" rel="noopener">Growmax demo</a>',
        'Check those fields in the <a href="/sap-integration#sample-order">SAP order example</a>',
      ),
  }))
  assert.deepEqual(row.sections, sections, 'HTML normalization changed ' + row.slug)
  if (row.sections[0]?.headingId === 'growmax-answer') {
    assert(guide && bodySections(row).length === row.sections.length - 2, row.slug)
    guides++
  }
}
const edited = docs.find((d) => d.sections[0]?.headingId === 'growmax-answer')!
edited.title = 'A revised guide'
edited.sections[0].content = '<p>An editor can change this answer.</p>'
edited.updatedAt = '2026-12-21T00:00:00.000Z'
const rendered = (await findArticle(edited.slug)) as Article
assert.equal(rendered.title, edited.title)
assert.equal(review(rendered)?.answer, 'An editor can change this answer.')
assert.equal(rendered.updatedAt, edited.updatedAt)
const rich = structuredClone(rendered)
rich.sections[0].content = '<p><em>Edited</em> answer with formatting</p>'
assert.equal(review(rich), undefined)
assert.deepEqual(bodySections(rich), rich.sections)
console.log({ posts: hosted.length, guides, futureEditorialUpdate: true })
