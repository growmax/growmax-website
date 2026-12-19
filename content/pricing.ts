const amount = (n: number) => n.toLocaleString('en-US')

// Keep plan cards, comparison tables and answers on the same limits.
export const plans = [
  {
    name: 'Solo',
    staff: 1,
    accounts: 25,
    warehouses: 1,
    storageGB: 1,
    price: 20,
    credits: 150,
    fit: 'For one seller handling enquiries and repeat orders.',
    features: ['B2B store and both apps', 'Unlimited quotes and orders', 'Minori and AI teammates'],
  },
  {
    name: 'Commerce',
    staff: 10,
    accounts: 500,
    warehouses: 1,
    storageGB: 5,
    price: 299,
    credits: 1000,
    fit: 'For teams selling online and in the field.',
    features: ['B2B store and both apps', 'Quoting and sales orders', 'Minori and AI teammates'],
  },
  {
    name: 'Growth',
    staff: 15,
    accounts: 1000,
    warehouses: 3,
    storageGB: 20,
    price: 699,
    credits: 5000,
    fit: 'For teams coordinating sales, inventory and purchasing.',
    features: [
      'Everything in Commerce',
      'Purchasing and supplier tools',
      'Buyer approvals and field planning',
    ],
  },
  {
    name: 'Scale',
    staff: 25,
    accounts: 2000,
    warehouses: 10,
    storageGB: 100,
    price: 1499,
    credits: 15000,
    fit: 'For distributors running multiple sites and connected systems.',
    features: ['Everything in Growth', 'APIs, webhooks and branding', 'Custom reports and priority support'],
  },
].map((plan) => ({
  ...plan,
  features: [
    `${plan.staff} staff${plan.staff === 1 ? ' member' : ''} · ${amount(plan.accounts)} active accounts`,
    plan.warehouses === 1
      ? `1 warehouse · ${plan.storageGB} GB storage`
      : `${plan.warehouses} warehouses${plan.name === 'Growth' ? ' and transfers' : ''}`,
    ...plan.features,
  ],
}))

export const teamCapacity = { perStaff: 19, perBuyerBlock: 19, blockSize: 100 }

export const rates: [string, number, number][] = [
  ['Business questions', 1, 0],
  ['Customer analyses', 2, 0],
  ['Personalised follow-ups', 2, 0],
  ['Product recommendations', 2, 0],
  ['Quote drafts', 5, 10],
  ['Repeat order drafts', 5, 0],
  ['Document extractions', 10, 10],
  ['Campaign drafts', 20, 0],
  ['Reactivation assessments', 5, 0],
]
export const matrix = [
  ['Business features', ...plans.map((p) => p.name)],
  ['Minori and AI teammates', 'All', 'All', 'All', 'All'],
  ['Staff', ...plans.map((p) => amount(p.staff))],
  ['Active buyers', ...plans.map((p) => amount(p.accounts))],
  ['Warehouses', ...plans.map((p) => amount(p.warehouses))],
  ['Included storage', ...plans.map((p) => amount(p.storageGB) + ' GB')],
  ['B2B store, rep and buyer apps', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Orders and quotes', 'Unlimited', 'Unlimited', 'Unlimited', 'Unlimited'],
  ['Purchasing and transfers', '—', '—', 'Yes', 'Yes'],
  ['Field planning and commissions', '—', '—', 'Yes', 'Yes'],
  ['Buyer approvals', '—', '—', 'Yes', 'Yes'],
  ['Zoho Inventory connection', '—', '—', 'Yes', 'Yes'],
  ['Reporting', 'Basic', 'Basic', 'Advanced', 'Custom'],
  ['APIs and webhooks', '—', '—', '—', 'Yes'],
  ['White labelling', '—', '—', '—', 'Yes'],
]
export const topUps = [
  { credits: 1000, price: 49 },
  { credits: 5000, price: 199 },
  { credits: 15000, price: 499 },
]
const options = topUps.map((pack) => amount(pack.credits) + ' credits for $' + pack.price)
export const packTerms =
  'Buy ' +
  options.slice(0, -1).join(', ') +
  ' or ' +
  options.at(-1) +
  '. Included credits expire at the end of each billing month. Purchased credits are valid for 12 months. Growmax uses the credits due to expire first.'

const [soloPlan, commercePlan, growthPlan, scalePlan] = plans
const monthly = (p: (typeof plans)[number]) => p.name + ' at US$' + amount(p.price) + ' per month'
const creditCost = (task: string) => rates.find(([label]) => label === task)![1]
const extraction = creditCost('Document extractions')
const draft = creditCost('Quote drafts')
export const quoteCost = extraction + draft
export const quoteTerms = `Extracting an enquiry document costs ${extraction} credits. Drafting the quotation costs ${draft} credits. Completing both tasks costs ${quoteCost} credits.`

export const pricingFAQ = [
  [
    'When do I pay for Growmax?',
    'Choose a plan, select your data region and verify your email. Once your workspace is ready, sign in and confirm your plan under Settings → Organization. Pay through Stripe Checkout to activate your subscription and monthly Minori credits. Prices are in USD, plus applicable taxes.',
  ],
  [
    'How much does Growmax B2B ecommerce cost?',
    `Plans start with ${monthly(soloPlan)} for one seller. A team of six with 180 active buyers and a single warehouse can use ${monthly(commercePlan)} for online orders and rep orders. Both include the B2B store, customer app, sales rep app and Minori. Compare approval and integration needs before choosing.`,
  ],
  [
    'Which plan supports dealer approvals and stock transfers?',
    `Choose ${monthly(growthPlan)} for a dealer portal with buyer approvals or for transfers between up to ${growthPlan.warehouses} warehouses. If an order must pass to another system through Growmax APIs or webhooks, compare ${monthly(scalePlan)}. Scope any ERP integration separately.`,
  ],
  [
    `What can I do with Solo for $${soloPlan.price} a month?`,
    `One seller can run a B2B store, manage ${soloPlan.accounts} active buyers and create unlimited quotes and orders. You get ${soloPlan.credits} Minori credits each month. That covers ${Math.floor(soloPlan.credits / quoteCost)} enquiry files turned into quote drafts if you use all your credits for this task. The credit allowance resets every billing month.`,
  ],
  [
    'When should I move from Solo to Commerce?',
    `Move to Commerce when you need a second staff member or more than ${soloPlan.accounts} active buyers. Commerce includes ${commercePlan.staff} staff members and ${amount(commercePlan.accounts)} active buyers. If you only need more Minori credits, you can buy a pack on Solo.`,
  ],
  [
    'Is Minori available on Solo?',
    'Yes. All plans include the same AI capabilities. The records and actions your teammates can use depend on your permissions and business features. A purchasing task requires purchasing to be enabled.',
  ],
  [
    'How are AI credits charged?',
    `Each completed task has a fixed credit cost. A business question costs ${creditCost('Business questions')} credit and a customer analysis costs ${creditCost('Customer analyses')} credits. Use the calculator to see all ${rates.length} rates.`,
  ],
  [
    'How much does an AI quote cost?',
    quoteTerms + ` Preparing 30 quotes from 30 enquiry documents costs ${30 * quoteCost} credits.`,
  ],
  ['How do extra credits work?', packTerms + ' You can buy more credits without changing your plan.'],
  [
    'What counts as an active buyer?',
    'Each buying account counts once if it has placed an order in the past 12 months. Repeat orders from that account use the same slot. Drafts, cancelled orders and orders awaiting payment do not count.',
  ],
  [
    'Can I add staff or active buyers to my plan?',
    `Solo includes one staff member and ${soloPlan.accounts} active buyers. Move to Commerce for more capacity. On Commerce, Growth and Scale, contact Growmax to arrange extra capacity. The monthly rate is US$${teamCapacity.perStaff} per additional staff member or US$${teamCapacity.perBuyerBlock} per block of ${teamCapacity.blockSize} additional active buyers. Growmax must confirm the increase separately. Reaching a limit never triggers an automatic charge.`,
  ],
]

export function packs(needed: number) {
  const target = Math.max(0, Math.ceil(needed))
  const [small, medium, large] = topUps
  // Five small packs cost more than one medium. Three medium packs cost
  // more than one large. After those exchanges only 15 mixes can be optimal.
  let price = Infinity,
    counts: number[] = []
  for (let s = 0; s < medium.credits / small.credits; s++) {
    for (let m = 0; m < large.credits / medium.credits; m++) {
      const shortfall = target - s * small.credits - m * medium.credits
      const l = Math.max(0, Math.ceil(shortfall / large.credits))
      const cost = s * small.price + m * medium.price + l * large.price
      if (cost < price) {
        price = cost
        counts = [s, m, l]
      }
    }
  }
  return { price, counts }
}
