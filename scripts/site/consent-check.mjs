// Browser regression with no analytics, form submissions or server writes.
import { chromium, expect } from '@playwright/test'
import assert from 'node:assert/strict'

const base = process.argv[2] || 'http://127.0.0.1:4944'
assert.ok(/^http:\/\/127\.0\.0\.1:\d+$/.test(base) || base === 'https://www.growmax.io')
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
const stream = 'G-6BRERV4M0J'
const tags = [], attempts = [], errors = []
try {
  const page = await browser.newPage({ reducedMotion:'reduce' })
  page.on('pageerror', e => errors.push(e.message))
  await page.route('**/*', route => {
    const req = route.request(), url = new URL(req.url())
    if (url.hostname === 'www.googletagmanager.com') {
      tags.push(url.pathname)
      return route.fulfill({contentType:'text/javascript',body:`
        const queue=window.dataLayer
        function reply(e) {
          if (e[0]==='get' && e[1]==='${stream}') {
            const now = Math.floor(Date.now()/1000)
            e[3](e[2]==='client_id'?'12345678.'+now:now)
          }
        }
        queue.push = function(e){ reply(e);return Array.prototype.push.call(this,e) }
        queue.slice().forEach(reply)`})
    }
    if (url.href === 'https://signup.growmaxai.com/api/measurement') {
      attempts.push(JSON.parse(req.postData()))
      return route.fulfill({status:200,json:{ticket:'a'.repeat(70)},headers:{'access-control-allow-origin':base}})
    }
    if (url.pathname.startsWith('/_vercel/') || url.hostname.includes('google-analytics')) tags.push(url.pathname)
    if (url.origin !== base || req.method() !== 'GET' || url.pathname.startsWith('/_vercel/')) return route.abort()
    return route.continue()
  })
  const button = name => page.getByRole('button', {name, exact:true}).first()
  const preferences = page.locator('footer [data-analytics-preferences]')
  await page.goto(base+'/pricing')
  await button('Decline').click()
  await page.goto(base+'/ai-quoting?private=ignore')
  await preferences.click()
  assert.deepEqual([attempts,tags],[[],[]])
  await button('Allow analytics').click()
  await expect.poll(()=>attempts.length).toBe(1)
  assert.equal(attempts[0].page,'/ai-quoting')
  assert.equal(attempts[0].entry,'/ai-quoting')
  assert.equal(attempts[0].consent,true)
  await page.goto(base+'/pricing')
  await expect.poll(()=>attempts.length).toBe(2)
  assert.equal(attempts[1].entry,'/ai-quoting')
  assert.equal(attempts[1].page,'/pricing')
  assert.ok(!JSON.stringify(attempts).includes('private'))
  await preferences.click()
  await button('Turn off').click()
  await expect.poll(()=>attempts.at(-1).action).toBe('forget')
  assert.equal(attempts[2].receipt,attempts[0].receipt)
  const count = tags.length
  await page.goto(base+'/privacy')
  await expect(preferences).toBeVisible()
  assert.equal(tags.length,count)
  assert.equal(attempts.length,3)
  assert.deepEqual(errors,[])
  console.log('Decline, accept, page attribution and withdrawal passed with all analytics endpoints intercepted.')
} finally {
  await browser.close()
}
