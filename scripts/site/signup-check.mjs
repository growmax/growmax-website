// Only GETs. Block trackers, demo sessions and form submissions. Optionally
// follow the four signup links as far as the public plan picker.
import { chromium, expect } from '@playwright/test'
import assert from 'node:assert/strict'
const baseURL = process.argv[2] || 'http://127.0.0.1:4944'
assert.ok(/^http:\/\/127\.0\.0\.1:\d+$/.test(baseURL) || baseURL === 'https://www.growmax.io')
const portal = 'https://signup.growmaxai.com/'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
try {
  const page = await browser.newPage({ baseURL, reducedMotion: 'reduce' })
  // Explicit opt-in. Network filtering below still blocks all third-party analytics and POSTs.
  await page.addInitScript((origin) => {
    if (window !== window.top || location.origin !== origin) return
    localStorage.setItem('growmax.analytics.1', JSON.stringify({
      allowed:true, receipt:crypto.randomUUID(), expires:Date.now()+600000,
    }))
  }, baseURL)
  const errors = []
  const checkPortal = process.env.CHECK_SIGNUP_PORTAL === '1'
  await page.route('**/*', (route) => {
    const req = route.request()
    const url = new URL(req.url())
    if (req.method() !== 'GET' || url.pathname.startsWith('/_vercel/')) return route.abort()
    if (url.origin === baseURL || (checkPortal && req.url().startsWith(portal))) return route.continue()
    return route.abort()
  })
  page.on('pageerror', (error) => errors.push(error.message))
  const picker = page.locator('.start-choice').first()
  const choices = new Map()
  const article = '/blog/ai-pricing-wholesale-distributors'
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 844 })
    for (const path of [
      '/',
      '/ai-quoting',
      '/sap-integration',
      '/comparisons/sparklayer-alternatives',
      article,
    ]) {
      const response = await page.goto(path)
      assert.equal(response.status(), 200, path)
      await page.evaluate(() => document.fonts.ready)
      const primary = page.locator('main a[data-signup]').first()
      const header = page.locator('.mast [data-signup]')
      await expect(header).toBeInViewport({ ratio: 1 })
      await expect(header).toHaveAttribute('href', portal)
      await expect(primary).toBeVisible()
      if (path !== article) await expect(primary).toBeInViewport({ ratio: 1 })
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        path + ' at ' + width,
      )
    }
    await picker.scrollIntoViewIfNeeded()
    await expect(page.locator('.mast [data-signup]')).toBeInViewport({ ratio: 1 })
    for (const [i, plan] of ['Solo', 'Commerce', 'Growth', 'Scale'].entries()) {
      const option = picker.getByRole('button').nth(i)
      await option.click()
      await expect(option).toHaveAttribute('aria-pressed', 'true')
      await expect(picker.getByRole('button', { pressed: true })).toHaveCount(1)
      await expect(picker.locator('.start-cost b')).toHaveText(plan)
      const link = picker.getByRole('link', { name: 'Sign up for ' + plan })
      const href = portal + '?plan=' + plan.toLowerCase()
      await expect(link).toHaveAttribute('href', href)
      await expect(link).toBeInViewport({ ratio: 1 })
      const amount = await picker.locator('.start-cost span').innerText()
      const credits = await picker.locator('.start-body p').last().innerText()
      choices.set(plan, {
        href,
        price: amount.match(/\$[\d,]+/)[0],
        credits: credits.match(/([\d,]+) Minori/)[1],
      })
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        plan + ' at ' + width,
      )
    }
    // Run after the site's delegated handler, without following this click.
    await page.evaluate(() =>
      window.addEventListener('click', (event) => event.preventDefault(), { once: true }),
    )
    await picker.locator('[data-signup]').click()
    const clicks = await page.evaluate(() =>
      (window.dataLayer || []).filter((args) => args[1] === 'signup_click').map((args) => args[2]),
    )
    assert.equal(clicks.length, 1)
    const { page_type, placement, plan } = clicks[0]
    assert.deepEqual(
      { page_type, placement, plan },
      { page_type: 'article', placement: 'article_plan', plan: 'scale' },
    )
    if (width >= 1200) {
      await page.locator('.post-grid aside a[href^="#"]').first().click()
      const top = await page.evaluate(
        () =>
          document.getElementById(decodeURIComponent(location.hash.slice(1)))?.getBoundingClientRect().top,
      )
      assert.ok(top >= (await page.locator('.mast').boundingBox()).height, 'Article heading is obscured')
    }
  }
  assert.deepEqual(errors, [])
  console.log(
    'Signup links, all four plans, reading navigation and signup_click passed at 320, 390, 768 and 1440 px.',
  )
  if (checkPortal) {
    for (const [plan, { href, price, credits }] of choices) {
      const response = await page.goto(href)
      assert.equal(response.status(), 200)
      await expect(page.locator('#plan')).toHaveValue(plan.toUpperCase())
      await expect(page.locator('#plan option:checked')).toContainText(plan + ' · ' + price + ' / month')
      await expect(page.locator('.ai-line')).toContainText(credits + ' AI credits per month')
      await expect(page.getByRole('heading', { name: 'Choose your region' })).toBeVisible()
      console.log(plan, price, credits, 'confirmed on signup. Stopped before region selection.')
    }
  }
} finally {
  await browser.close()
}
