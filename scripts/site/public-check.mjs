// Read-only smoke checks. Block all third-party requests and non-GET methods in the test browser.
import { chromium, expect } from '@playwright/test'
import assert from 'node:assert/strict'
import { load } from 'cheerio'
const baseURL = process.argv[2] || 'http://127.0.0.1:4825'
assert.ok(/^http:\/\/127\.0\.0\.1:\d+$/.test(baseURL) || baseURL === 'https://www.growmax.io')
const portal =
  process.env.NEXT_PUBLIC_GROWMAX_UAT === '1'
    ? 'https://signup.growmax.dev/'
    : 'https://signup.growmaxai.com/'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
try {
  const page = await browser.newPage({ baseURL, reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.origin !== baseURL || route.request().method() !== 'GET') return route.abort()
    return route.continue()
  })
  for (const path of [
    '/',
    '/pricing',
    '/features',
    '/quote-management',
    '/ai-quoting',
    '/inventory-management',
    '/dealer-portal-software',
    '/customer-app',
    '/sales-rep-app',
    '/b2b-ecommerce',
    '/order-management',
    '/invoicing-and-collections',
    '/minori-ai',
    '/demo',
    '/blog',
  ]) {
    const res = await fetch(baseURL + path)
    assert.equal(res.status, 200)
    const $ = load(await res.text())
    assert.equal($('iframe[src*="127.0.0.1"],a[href*="127.0.0.1"],a[href^="/signup"]').length, 0, path)
    if (path === '/') {
      assert.equal($('#workspace iframe[name="growmax-live"]').length, 1)
      assert.match($('#workspace h2').text(), /real Growmax app/)
      assert.ok($('a[href="#workspace"]').length)
      assert.ok($('a[href="#try-enquiry"]').length)
    }
    for (const frame of $('iframe[name="growmax-live"][src]').toArray())
      assert.equal(new URL($(frame).attr('src')).origin, 'https://growmax-demo-production.up.railway.app')
    assert.equal($('header a.solid').attr('href'), portal, path)
    assert.equal($('header nav a[href="/pricing"]').length, 1, path)
    for (const el of $('a[href^="#"]').toArray()) {
      const id = $(el).attr('href').slice(1)
      if (id.startsWith('try-')) {
        assert.equal($('#workspace').length, 1, path + '#' + id)
        continue
      }
      if (id) assert.ok($('[id="' + id + '"]').length, path + '#' + id)
    }
  }
  for (const width of [1366, 390, 320]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/features')
    if (await page.locator('#hamburger').isVisible()) await page.locator('#hamburger').click()
    await page.locator('header nav a[href="/pricing"]').click()
    await expect(page.locator('h1')).toContainText('Growmax plans')
    for (const plan of ['solo', 'commerce', 'growth', 'scale'])
      await expect(page.locator('.plans a[href="' + portal + '?plan=' + plan + '"]')).toHaveCount(1)
    for (const [n, plan] of [
      [3, 'scale'],
      [1, 'commerce'],
      [2, 'growth'],
      [0, 'solo'],
    ]) {
      await page.locator('.estimator select').selectOption(String(n))
      await expect(page.locator('.result a')).toHaveAttribute('href', portal + '?plan=' + plan)
    }
    for (const path of [
      '/pricing#calculator',
      '/b2b-ecommerce#pricing',
      '/customer-app#approval',
      '/demo',
      '/comparisons/zoey-alternatives',
      '/blog',
    ]) {
      const response = await page.goto(path)
      if (response && response.status() !== 200) throw Error(path + ' ' + response.status())
      for (const select of await page.locator('select:visible').all()) {
        const inset = await select.evaluate((n) => {
          const s = getComputedStyle(n)
          return [s.appearance, s.paddingRight, s.backgroundImage.includes('svg'), s.backgroundPositionX]
        })
        assert.ok(
          inset[0] === 'none' && parseFloat(inset[1]) >= 38 && inset[2] && inset[3].includes('14px'),
          path + ' ' + width + ' ' + JSON.stringify(inset),
        )
      }
      if (path === '/pricing#calculator')
        await page
          .locator('.math')
          .screenshot({ path: 'docs/migration/.scratch/always/plan-select-' + width + '.png' })
    }
  }
  assert.deepEqual(errors, [])
  console.log(
    'Public build, plan destinations, browser navigation and select insets passed. Hosted demo links verified. Local preview URLs are absent.',
  )
} finally {
  await browser.close()
}
