import { plans, quoteCost, quoteTerms } from './pricing'

// Sample records are shared with the public walkthrough. Keep all arithmetic in cents.
export const exampleLines = [
  { sku: 'ELEC-1053', item: 'Twin & earth · 100 m', quantity: 4, unitCents: 10800 },
  { sku: 'ELEC-1055', item: 'Type B breaker · 32 A', quantity: 16, unitCents: 870 },
  { sku: 'ELEC-1054', item: 'IP66 box · 100 × 100 mm', quantity: 12, unitCents: 360 },
].map((line) => ({ ...line, lineCents: line.quantity * line.unitCents }))
export const subtotalCents = exampleLines.reduce((n, item) => n + item.lineCents, 0)
export const sampleUSD = (cents: number) => '$' + (cents / 100).toFixed(2)
export const reviewedOn = '2026-12-18'
export const sourceFile = '/ridgeline-enquiry.csv'
export const resultFile = '/examples/ridgeline-quote.csv'
export const factsPath = '/growmax-facts.json'

type Evidence = {
  title: string
  question: string
  answer: string
  test: string
  rows: [string, string][]
  next: string
  link: string
}

export const evidence: Record<string, Evidence> = {
  '/ai-quoting': {
    title: 'AI quoting software',
    question: 'Can you price this enquiry without product codes?',
    answer:
      'Yes. Ridgeline’s three descriptions match a 100 m cable roll, a 32 A Type B breaker and a 100 × 100 mm box. At the sample account prices, the draft comes to ' +
      sampleUSD(subtotalCents) +
      ' before tax and delivery. ' +
      quoteTerms,
    test:
      'Remove the box dimensions and repeat the exercise. A rep should check the size before accepting a match. The other two lines total ' +
      sampleUSD(subtotalCents - exampleLines[2].lineCents) +
      '.',
    rows: exampleLines.map((line) => [
      line.quantity + ' × ' + line.item + ' at ' + sampleUSD(line.unitCents),
      sampleUSD(line.lineCents),
    ]),
    next: '/pricing',
    link: 'Compare credits by plan',
  },
  '/dealer-portal-software': {
    title: 'Dealer portal software',
    question: 'Can a branch place this order on its own?',
    answer:
      'A branch buyer with a $500 approval limit needs a manager to release this ' +
      sampleUSD(subtotalCents) +
      ' order. Give the manager the original basket to review. In Growmax, buyer approvals start on ' +
      plans[2].name +
      ' at US$' +
      plans[2].price +
      ' a month.',
    test: 'Sign in as a second branch. Check that its team can see only its assigned orders. Confirm that the first branch has one order after approval.',
    rows: [
      ['Branch limit', '$500.00'],
      ['Order before delivery and tax', sampleUSD(subtotalCents)],
      ['Over the limit', sampleUSD(subtotalCents - 50000)],
    ],
    next: '/order-approvals',
    link: 'Follow the approval steps',
  },
  '/order-management': {
    title: 'B2B order management software',
    question: 'What stays open after the first shipment?',
    answer:
      'The contractor ordered four rolls and 16 breakers. Ship all the cable and ten breakers today. The order should still show six breakers outstanding, with a value of ' +
      sampleUSD(6 * exampleLines[1].unitCents) +
      ' before tax.',
    test: 'Ask the rep and the buyer to find the remaining six breakers independently. Compare their answers before the warehouse ships the balance.',
    rows: [
      ['Cable rolls delivered', '4 of 4'],
      ['Breakers delivered', '10 of 16'],
      ['Breakers still due', '6'],
    ],
    next: '/inventory-management',
    link: 'Check reserved stock',
  },
  '/b2b-ecommerce-for-distributors': {
    title: 'Wholesale ordering platform',
    question: 'What should the rep reorder when six boxes are still due?',
    answer:
      'The account has already ordered 1,000 fasteners. Fourteen boxes of 50 have shipped and six boxes remain open. For this requirement the rep should place zero new orders.',
    test: 'Have the buyer open the previous basket and the rep check outstanding quantities at the same time. Before either reorders, confirm who will deliver the remaining 300 fasteners.',
    rows: [
      ['Ordered · 20 boxes', '1,000 units'],
      ['Shipped · 14 boxes', '700 units'],
      ['Open · 6 boxes', '300 units'],
    ],
    next: '/order-management',
    link: 'Follow a partial shipment',
  },
  '/b2b-ecommerce': {
    title: 'B2B ecommerce platform',
    question: 'Did the café order cups or cases?',
    answer:
      'A spreadsheet says “12 cups”. The café needs 12 cases of 50. A buyer who orders the individual unit would receive 12 cups and be short by 588. Confirm the pack and show the buyer 600 cups before checkout.',
    test: 'Try the upload with the case code and the individual cup code. Compare quantities, selling units and account prices before confirming the order.',
    rows: [
      ['Individual cups', '12'],
      ['12 cases of 50', '600'],
      ['Difference', '588 cups'],
    ],
    next: '/b2b-pricing',
    link: 'Test variant and quantity pricing',
  },
}

export const sampleTasks = Math.floor(plans[0].credits / quoteCost)
