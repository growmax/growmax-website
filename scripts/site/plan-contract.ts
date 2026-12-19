// Pass the API checkout and onboarding checkout as arguments when using worktrees.
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { signupClickPlan, signupUrl } from '../../lib/site/signup'
import { plans, topUps, packs, rates } from '../../content/pricing'

async function check() {
  const server = resolve(process.argv[2] || '../ARC', 'apps/api/src/modules/billing/constants/plan-limits.ts')
  const portal = resolve(process.argv[3] || '../ARC-Onboarding', 'shared/plans.ts')
  const { PUBLIC_PLANS, PLAN_LIMITS, resolvePlanFeatures } = await import(server)
  const { MINORI_PACKS, TASK_FEES } = await import(resolve(server, '../task-pricing.ts'))
  const { plans: signupPlans, planFromSearch } = await import(portal)
  assert.deepEqual(
    PUBLIC_PLANS,
    plans.map((p) => p.name.toUpperCase()),
  )
  assert.deepEqual(
    PUBLIC_PLANS,
    signupPlans.map((p: { id: string }) => p.id),
  )
  for (const [i, p] of plans.entries()) {
    const url = new URL(signupUrl(p.name))
    assert.equal(url.origin, 'https://signup.growmaxai.com')
    const slug = p.name.toLowerCase()
    assert.equal(signupClickPlan(url.href), slug)
    assert.equal(signupClickPlan(url.href + '&_gl=1*example'), slug)
    assert.equal(signupClickPlan(url.href + '&plan=solo'), null)
    assert.equal(signupClickPlan(url.href + '&_gl=1&email=private'), null)
    assert.equal(signupClickPlan(url.href.replace('signup.', 'other.')), null)
    const choice = planFromSearch(url.search)
    const key = PUBLIC_PLANS[i]
    const api = PLAN_LIMITS[key]
    assert.equal(choice.id, key)
    assert.equal(choice.price, p.price)
    assert.equal(choice.credits, p.credits)
    assert.deepEqual(
      [
        api.displayName,
        api.price,
        api.aiCreditsIncludedCents,
        api.users,
        api.customers,
        api.warehouses,
        api.storageBytes / 1024 ** 3,
      ],
      [p.name, p.price, p.credits, choice.staff, choice.accounts, choice.warehouses, choice.storageGB],
    )
    assert.ok(
      p.features.includes(
        choice.staff +
          (choice.staff === 1 ? ' staff member · ' : ' staff · ') +
          choice.accounts.toLocaleString('en-US') +
          ' active accounts',
      ),
    )
    const features = resolvePlanFeatures(key, null, 'active', [])
    assert.ok(features.catalogCopilot && features.customerCopilot && features.copilotScheduler)
    assert.equal(features.purchaseOrders, ['GROWTH', 'SCALE'].includes(key))
    assert.equal(features.buyerApprovals, ['GROWTH', 'SCALE'].includes(key))
    assert.equal(features.zohoIntegration, ['GROWTH', 'SCALE'].includes(key))
    assert.equal(features.fieldPlanning, ['GROWTH', 'SCALE'].includes(key))
    assert.equal(features.commissions, ['GROWTH', 'SCALE'].includes(key))
    assert.equal(features.apiAccess, key === 'SCALE')
    assert.equal(features.webhooks, key === 'SCALE')
    assert.equal(features.whiteLabeling, key === 'SCALE')
    assert.equal(resolvePlanFeatures('SETUP', { requestedPlan: key }, null, []).webhooks, false)
    assert.equal(resolvePlanFeatures(key, null, 'canceled', []).salesOrders, false)
  }
  assert.equal(signupClickPlan(signupUrl() + '?_gl=1*example'), 'default')
  assert.equal(signupClickPlan(signupUrl() + '?plan=unknown'), null)
  assert.equal(signupUrl('enterprise'), signupUrl())
  assert.deepEqual(topUps, [
    { credits: 1000, price: 49 },
    { credits: 5000, price: 199 },
    { credits: 15000, price: 499 },
  ])
  const fees = Object.fromEntries(rates.map(([name, fee]) => [name, fee]))
  assert.deepEqual(fees, {
    'Business questions': 1,
    'Customer analyses': 2,
    'Personalised follow-ups': 2,
    'Product recommendations': 2,
    'Quote drafts': 5,
    'Repeat order drafts': 5,
    'Document extractions': 10,
    'Campaign drafts': 20,
    'Reactivation assessments': 5,
  })
  assert.deepEqual(
    MINORI_PACKS.map(({ credits, amountCents }: { credits: number; amountCents: number }) => ({
      credits,
      price: amountCents / 100,
    })),
    topUps,
  )
  assert.deepEqual(TASK_FEES, {
    question: fees['Business questions'],
    customerAnalysis: fees['Customer analyses'],
    followUp: fees['Personalised follow-ups'],
    recommendation: fees['Product recommendations'],
    quote: fees['Quote drafts'],
    repeatOrder: fees['Repeat order drafts'],
    extraction: fees['Document extractions'],
    campaign: fees['Campaign drafts'],
    reactivation: fees['Reactivation assessments'],
  })
  assert.equal(fees['Document extractions'] + fees['Quote drafts'], 15)
  assert.deepEqual(packs(-1), { price: 0, counts: [0, 0, 0] })
  assert.deepEqual(packs(0), { price: 0, counts: [0, 0, 0] })
  assert.deepEqual(packs(4000), { price: 196, counts: [4, 0, 0] })
  assert.deepEqual(packs(4001), { price: 199, counts: [0, 1, 0] })
  assert.deepEqual(packs(12001), { price: 499, counts: [0, 0, 1] })
  const [solo, commerce] = plans
  const initial = rates.reduce((sum, [, fee, volume]) => sum + fee * volume, 0)
  assert.equal(initial, solo.credits)
  assert.equal(solo.price, 20)
  assert.equal(initial, 150)
  const example = rates.reduce(
    (sum, [name, fee, volume]) => sum + fee * (name === 'Business questions' ? 4850 : volume),
    0,
  )
  assert.equal(commerce.price + packs(example - commerce.credits).price, 495)
  // Compare the estimator to a separate dynamic-programming minimum up to 100,000 credits.
  const best = [0]
  for (let i = 1; i <= 200; i++) {
    const price = Math.min(...topUps.map((item) => item.price + best[Math.max(0, i - item.credits / 500)]))
    best.push(price)
    for (const n of [i * 500 - 499, i * 500]) {
      const result = packs(n)
      assert.equal(result.price, price)
      assert.equal(result.counts.length, topUps.length)
      assert.ok(result.counts.every((c) => Number.isInteger(c) && c >= 0))
      assert.equal(
        result.counts.reduce((sum, c, k) => sum + c * topUps[k].price, 0),
        price,
      )
      assert.ok(result.counts.reduce((sum, c, k) => sum + c * topUps[k].credits, 0) >= n)
    }
  }
  console.log(
    'All four plan handoffs, monthly prices, entitlements, limits, nine task fees and 400 top-up estimates passed.',
  )
}
check().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
