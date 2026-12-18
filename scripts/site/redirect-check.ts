import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import nextConfig from '../../next.config'
import { blogAliases } from '../../blog-aliases'
import journal from '../../content/published-journal.json'
import { redirects as historical } from '../../docs/migration/evidence/P1.1-db-redirects.json'

const paths = new Set(journal.map((post) => '/blog/' + post.slug))
const rules = await nextConfig.redirects!()
const sources = new Set(rules.map((r) => r.source))
for (const row of historical) {
  assert(paths.has(row.old_path), 'Reconcile a retired article: ' + row.old_path)
}
for (const path of paths) assert(!sources.has(path), 'Article masked by redirect: ' + path)
for (const [slug, target] of blogAliases) {
  assert(paths.has('/blog/' + target), 'Missing destination: ' + target)
  assert(
    rules.some((r) => r.source === '/blog/' + slug && r.destination === '/blog/' + target && r.permanent),
    'Alias missing in redirect manifest: ' + slug,
  )
}
for (const file of [
  'middleware.ts',
  'app/blog/[slug]/page.tsx',
  'app/api/blog-redirects/route.ts',
  'lib/site/articles.ts',
]) {
  assert.doesNotMatch(
    readFileSync(file, 'utf8'),
    /DATABASE_URL|@neondatabase|blog_redirects|lib\/(?:db|storage)\b/,
    file,
  )
}
console.log({
  published: paths.size,
  historical: historical.length,
  staticBlogAliases: blogAliases.size,
  redirects: rules.length,
})
