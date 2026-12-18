import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { info } from '../../content/pages'
import { evidence } from '../../content/features'
import { priceFAQ, approvalFAQ } from '../../content/featurePages'
import { samplePrice } from '../../lib/site/sample-price'
import { trade } from '../../content/trade'
import { industries } from '../../content/industries'
import { vendors, testsByVendor } from '../../content/comparisons'
const root = process.argv[2]
const titles = new Set<string>(),
  groups = new Set<string>()
for (const [group, title, body, path, source] of evidence) {
  assert.ok(info(path), 'No route for ' + title)
  assert.ok(!titles.has(title), title)
  titles.add(title)
  groups.add(group)
  assert.ok(body.length > 30 && !/\bARC\b|Growmax Enterprise/.test(body), title)
  const match = source.match(/^((?:apps|docs|packages)\/.+):(\d+)$/)
  assert.ok(match, source)
  if (root) {
    const lines = readFileSync(resolve(root, match[1]), 'utf8').split('\n')
    assert.ok(Number(match[2]) >= 1 && Number(match[2]) <= lines.length, source)
  }
}
for (const article of industries) {
  const sample = trade[article.path]
  assert.equal(sample.items.length, 3)
  assert.ok(sample.request && sample.check && sample.decision)
}
for (const v of vendors) {
  const t = testsByVendor[v.path]
  assert.equal(t.steps.length, 3)
  assert.ok(t.strength && t.growmax && v.source.startsWith('https://'))
  assert.ok(info(v.first) && info(v.second))
}
assert.ok(priceFAQ.length && approvalFAQ.length)
assert.deepEqual(samplePrice(0, 10, 2), {
  ordinary: 100000,
  base: 90000,
  rate: 9000,
  tier: 4500,
  offer: 7200,
  total: 78300,
})
for (const variant of [0, 1])
  for (const account of [0, 1, 2])
    for (let qty = 1; qty <= 24; qty++) {
      const a = samplePrice(variant, qty, account)
      const percentage = [97, 92, 87][account]
      assert.equal(a.total, (variant ? 140 : 100) * qty * (qty >= 10 ? 0.9 : 1) * percentage)
      assert.ok(a.total <= a.ordinary && a.total > 0 && Number.isSafeInteger(a.total))
    }
console.log({
  capabilities: titles.size,
  groups: groups.size,
  verifiedSourceLocations: root ? evidence.length : undefined,
  industries: industries.length,
  comparisons: vendors.length,
  priceExamples: 144,
})
