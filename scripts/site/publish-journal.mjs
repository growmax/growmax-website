import { readFile, rename, writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

// Export only the sanitized, published API response from a running local Payload-backed website.
const base = new URL(process.argv[2] || 'http://127.0.0.1:4820')
assert(['localhost', '127.0.0.1'].includes(base.hostname) && !base.username && !base.password)
const path = 'content/published-journal.json'
const previous = await readFile(path, 'utf8')
  .then(JSON.parse)
  .catch((e) => {
    if (e.code !== 'ENOENT') throw e
    return []
  })
const response = await fetch(new URL('/api/blog', base), {
  redirect: 'error',
  signal: AbortSignal.timeout(30000),
})
assert.equal(response.status, 200)
const bySlug = new Map()
const rows = (await response.json()).map((post) => {
  assert(post.published === true && (!post._status || post._status === 'published'))
  assert(/^[a-z0-9-]+$/.test(post.slug) && !bySlug.has(post.slug), 'Bad or repeated slug ' + post.slug)
  assert(post.title && post.sections?.length && Number.isFinite(Date.parse(post.createdAt)), post.slug)
  const keys =
    'id slug title category author authorTeam excerpt date createdAt updatedAt readTime published relatedSlugs'.split(
      ' ',
    )
  const item = Object.fromEntries(keys.map((key) => [key, post[key]]))
  item.sections = post.sections.map(({ heading, headingId, content }) => {
    assert.equal(typeof content, 'string')
    assert(
      !/<(?:script|iframe|form|object|embed)\b|\son[a-z]+\s*=\s*["']|javascript:/i.test(content),
      post.slug,
    )
    return {
      heading,
      headingId,
      content,
    }
  })
  bySlug.set(item.slug, item)
  return item
})
assert(rows.length >= 178, 'Incomplete published collection')
for (const old of previous) {
  const next = bySlug.get(old.slug)
  assert(next, 'Missing published article ' + old.slug)
  for (const section of old.sections)
    if (section.headingId)
      assert(
        next.sections.some((s) => s.headingId === section.headingId),
        'Missing anchor ' + old.slug + '#' + section.headingId,
      )
}
const json =
  JSON.stringify(
    rows.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt) || a.slug.localeCompare(b.slug)),
    null,
    2,
  ) + '\n'
assert(!/(?:[rs]k_(?:test|live)_|whsec_)[a-zA-Z0-9]{15,}/.test(json))
await writeFile(path + '.new', json)
await rename(path + '.new', path)
console.log('Published articles validated:', rows.length)
