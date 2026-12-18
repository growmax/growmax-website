// Verify the published run and all primary interactions without submitting a form.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { chromium } from '@playwright/test'

const origin = process.argv[2] || 'http://127.0.0.1:4879'
assert.ok(/^http:\/\/127\.0\.0\.1:\d+$/.test(origin) || origin === 'https://www.growmax.io')
const folder = '/benchmarks/quoting-v1/'
const pagePath = '/ai-quoting/benchmark'
async function get(path) {
  const res = await fetch(origin + path, { redirect: 'error' })
  assert.equal(res.status, 200, path)
  const data = Buffer.from(await res.arrayBuffer())
  const digest = (bytes) => createHash('sha256').update(bytes).digest('hex')
  assert.equal(digest(data), digest(readFileSync('public' + path)), path)
  return data
}
const [input, key, obs] = await Promise.all(
  ['inputs', 'answers', 'observations'].map(async (name) => JSON.parse(await get(folder + name + '.json'))),
)
await get('/benchmarks/growmax-quoting-v1.zip')
await Promise.all(
  ['predictions.csv', 'catalogue.csv', 'README.md', 'score.py'].map((file) => get(folder + file)),
)
assert.equal(input.cases.length, 9)
for (const c of input.cases)
  assert.equal(
    createHash('sha256')
      .update(await get(folder + c.file))
      .digest('hex'),
    c.sha256,
  )
assert.deepEqual(
  obs.map((l) => l.id),
  key.map((l) => l.id),
)
assert.equal(new Set(key.map((l) => l.id)).size, 21)
assert.equal(key.filter((l) => l.sku).length, 16)
assert.equal(obs.filter((l) => l.localModel).length, 14)
assert.deepEqual(
  obs.filter((l, i) => l.suggestion !== key[i].sku).map((r) => r.id),
  ['02-1', '02-2', '09-1'],
)
assert.equal(obs.filter((l) => !l.suggestion).length, 2)
for (const [id, total] of Object.entries({
  '01': 61440,
  '02': 2240,
  '03': 11970,
  '04': 14550,
  '05': 30300,
  '06': 51720,
  '07': 0,
  '08': 32400,
  '09': 0,
})) {
  const rows = key.filter((l) => l.id.startsWith(id + '-'))
  assert.ok(rows.length)
  assert.equal(
    rows.reduce((sum, l) => sum + (l.sellQty || 0) * (l.unitCents || 0), 0),
    total,
  )
  for (const l of rows) {
    assert.ok(!l.sku || input.catalogue.some((v) => v.sku === l.sku))
    assert.equal(
      l.action,
      l.sellQty ? (total > 50000 ? 'approve' : 'draft') : id === '07' ? 'superseded' : 'hold',
    )
  }
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
try {
  for (const width of [1440, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 945 }, reducedMotion: 'reduce' })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.route('**/*', (r) =>
      new URL(r.request().url()).origin === origin && r.request().method() === 'GET'
        ? r.continue()
        : r.abort(),
    )
    await page.goto(origin + pagePath, { waitUntil: 'networkidle' })
    assert.equal(await page.locator('h1').count(), 1)
    assert.equal(
      await page.locator('link[rel=canonical]').getAttribute('href'),
      'https://www.growmax.io' + pagePath,
    )
    assert.ok(
      (await page.locator('script[type="application/ld+json"]').allTextContents()).some((s) =>
        s.includes('"Dataset"'),
      ),
    )
    assert.equal(await page.locator('a[href^="#line-"]').count(), 21)
    assert.equal(await page.locator('article [id^=line-]').count(), 21)
    const fit = async () =>
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        'overflow ' + width,
      )
    await fit()
    if (process.env.CAPTURE_DIR)
      await page.screenshot({ path: process.env.CAPTURE_DIR + '/benchmark-' + width + '.png' })
    for (const [name, count] of [
      ['Incorrect', 3],
      ['Unclear', 5],
    ]) {
      await page.getByRole('button', { name: new RegExp('^' + name) }).click()
      assert.equal(await page.locator('article [id^=line-]:visible').count(), count)
      await fit()
    }
    await page.locator('a[href="#line-07-2"]').click()
    await page.locator('#line-07-2').waitFor({ state: 'visible' })
    assert.ok((await page.locator('#line-07-2').innerText()).includes('Superseded'))
    assert.equal(await page.locator('article [id^=line-]').count(), 21)
    await page.locator('article h3 button').first().click()
    await page.locator('#line-01-1').waitFor({ state: 'visible' })
    await fit()
    assert.deepEqual(errors, [])
    await page.close()
  }
  console.log(
    'PASS · 9 enquiries, 21 decisions, file digests, reference prices, canonical, dataset, filters, deep links and three widths',
  )
} finally {
  await browser.close()
}
