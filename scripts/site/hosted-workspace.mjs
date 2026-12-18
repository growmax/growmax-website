// Live read-only smoke test. Never submits a chat, customer enquiry, quote or lead.
// Origin checks are identical to a real visit. An optional local production build can
// replace only the parent page while the browser keeps the expected parent origin.
import assert from 'node:assert/strict'
import { chromium, expect } from '@playwright/test'
const site = 'https://www.growmax.io'
const app = 'https://growmax-demo-production.up.railway.app'
const local = process.argv[2]
if (local) assert.match(local, /^http:\/\/127\.0\.0\.1:\d+$/)
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
try {
  for (const mobile of [false, true]) {
    const ctx = await browser.newContext({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 },
      reducedMotion: mobile ? 'reduce' : 'no-preference',
    })
    const failed = []
    await ctx.route('**/*', async (route) => {
      const req = route.request()
      const url = new URL(req.url())
      if (url.origin === app) {
        if (req.method() === 'POST') {
          const safe =
            ['/demo/open', '/demo/session', '/demo/resume'].includes(url.pathname) ||
            (url.pathname === '/graphql' && /^\s*query\b/.test(req.postDataJSON()?.query ?? ''))
          if (!safe) return route.abort()
        }
        return route.continue()
      }
      if (url.origin !== site || req.method() !== 'GET') return route.abort()
      if (!local) return route.continue()
      const response = await route.fetch({ url: local + url.pathname + url.search, maxRedirects: 0 })
      await route.fulfill({ response })
    })
    const page = await ctx.newPage()
    page.on('pageerror', (e) => failed.push(e.name))
    const work = page.locator('#workspace')
    await page.goto(site + '/', { waitUntil: 'domcontentloaded' })
    await page.getByRole('link', { name: 'Try the real app' }).first().click()
    const product = work.frameLocator('iframe[name=growmax-live]')
    await expect(product.getByText(/QT26120068/).first()).toBeVisible({ timeout: 40000 })
    await expect(product.locator('html')).toHaveAttribute('data-skin', 'ink')
    await expect(product.locator('body')).not.toContainText(
      /\bARC\b|Error loading quote|new version is available/,
    )
    await expect(work.locator('.gm-proof')).toHaveAttribute('data-phase', '3', { timeout: 12000 })
    if (!mobile) {
      await work.getByRole('button', { name: 'Expand Growmax' }).click()
      await expect(work).toHaveClass(/full-app/)
      await page.keyboard.press('Escape')
      await expect(work).not.toHaveClass(/full-app/)
    }
    await work.getByRole('button', { name: 'Overview', exact: true }).click()
    await expect(product.getByText(/Good (morning|afternoon|evening),/).first()).toBeVisible({
      timeout: 30000,
    })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
    await expect(work.locator('.under button')).toContainText('10 of 10')
    assert.deepEqual(failed, [])
    await ctx.close()
    console.log(
      (mobile ? 'Mobile' : 'Desktop') +
        ' passed. Ink Refined, sample quote, dashboard and unused Minori allowance.',
    )
  }
} finally {
  await browser.close()
}
