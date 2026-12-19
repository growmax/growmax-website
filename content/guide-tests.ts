// Search Console showed buyers comparing these workflows. Keep the editor's article,
// headline, answer and publication date intact. If a post is retitled, review its companion first.
type Guide = {
  headline: string
  title: string
  description: string
  question: string
  example: string
  links: [string, string][]
}

const guides: Record<string, Guide> = {
  'wholesale-distributors-guide': {
    headline: 'How wholesale distributors buy, sell and replenish stock',
    title: 'What Is a Wholesale Distributor? A Worked Example',
    description:
      'Follow a wholesale distributor from supplier purchase to retailer reorder. See who holds stock, how case pricing works and when to replenish.',
    question: 'What does a distributor earn on one case?',
    example:
      'A distributor buys 40 cases at $60 each and sells 30 at $75 each. Those sales bring in $2,250. The 30 cases cost $1,800, leaving $450 in gross profit before other costs. The remaining ten cases tie up $600. A repeat order for 12 cases leaves two to source.',
    links: [
      ['/b2b-pricing', 'Try a wholesale price break'],
      ['/purchase-order-management', 'Plan the replacement purchase'],
    ],
  },
  'top-wholesale-ordering-platforms-2026': {
    headline: 'How to choose a wholesale ordering platform for repeat sales',
    title: 'Wholesale Ordering Platforms Compared for B2B Reorders',
    description:
      'Compare wholesale ordering systems for reps and buyers. Test a repeat order with a new case size, a changed price and a short shipment.',
    question: 'Can the ordering system spot a change in case size?',
    example:
      'Last month a dealer bought four cases of 12 filters. Today each case holds eight. Reordering four cases would deliver only 32 filters. Ask the buyer to order the original 48 units, then check whether the rep sees six cases, the current contract price and the same delivery address.',
    links: [
      ['/b2b-ecommerce-for-distributors', 'See wholesale ordering'],
      ['/comparisons/sparklayer-alternatives', 'Compare SparkLayer'],
      ['/comparisons/b2b-wave-alternatives', 'Compare B2B Wave'],
    ],
  },
  'best-dealer-portal-software-2026': {
    headline: 'Dealer portal software for manufacturers and distributors',
    title: 'Dealer Portal Software Compared for B2B Distribution',
    description:
      'Compare dealer portals for branch approvals, account pricing and SAP orders. Use one dealer order to test permissions, stock and split deliveries.',
    question: 'Who can approve an order for a second branch?',
    example:
      'Give a branch buyer a $2,000 limit and a $2,300 basket. Ask the buyer to change the delivery branch, then sign in as the original branch manager. Check who can see the order, which contract price applies and whose approval releases it. Repeat after one item goes out of stock.',
    links: [
      ['/order-approvals', 'Try a branch approval'],
      ['/dealer-portal-software', 'Explore dealer portal software'],
      ['/comparisons/corevist-alternatives', 'Compare Corevist for SAP'],
    ],
  },
  'best-sap-b2b-commerce-solutions': {
    headline: 'SAP B2B ecommerce solutions for ECC and S/4HANA',
    title: 'SAP B2B Ecommerce Compared for ECC and S/4HANA',
    description:
      'Compare Corevist, Sana Commerce and Growmax for SAP B2B ecommerce. Trace a dealer price, a ship-to change and a sales order back to ECC or S/4HANA.',
    question: 'Can you trace a web order back to the correct SAP account?',
    example:
      'Choose one sold-to customer with two ship-to locations. Place the same item in both baskets, then change the quantity in one. Ask the vendor to show where each price and delivery promise came from. Follow the submitted order back to its SAP document number and check that a retry leaves one order.',
    links: [
      ['/sap-integration', 'Follow a Growmax SAP order'],
      ['/comparisons/corevist-alternatives', 'Review Corevist'],
      ['/comparisons/sana-commerce-alternatives', 'Review Sana Commerce'],
    ],
  },
  'best-b2b-ecommerce-platforms-2026': {
    headline: 'B2B ecommerce platforms for distributors and manufacturers',
    title: 'B2B Ecommerce Platforms Compared for Wholesale Buyers',
    description:
      'Compare B2B ecommerce platforms using a dealer reorder and an unfamiliar RFQ. Test customer pricing, product matching, sales rep access and approvals.',
    question: 'Can a buyer and a rep finish the same order?',
    example:
      'Ask a buyer to save a basket with two contract-priced products. Have a rep add an item sold by the reel. Return to the buyer’s account and check the unit, price and approval total before submitting. Look for a single order history that both people can follow.',
    links: [
      ['/b2b-ecommerce', 'Explore the B2B storefront'],
      ['/comparisons/shopify-plus-b2b-alternatives', 'Compare Shopify Plus'],
      ['/comparisons/b2b-wave-alternatives', 'Compare B2B Wave'],
    ],
  },
  'cpq-software-guide-small-medium-industrial-businesses': {
    headline: 'How small manufacturers can evaluate CPQ software',
    title: 'CPQ or AI Quoting Software for Small Manufacturers?',
    description:
      'Decide when to configure a product and when to match an RFQ to a catalog. Use an industrial enquiry to compare CPQ and AI quoting software.',
    question: 'Does this enquiry need a configurator?',
    example:
      '“Replace motor M42” calls for a catalog match if M42 has one valid replacement. “Supply a motor for a washdown line” leaves the voltage, enclosure rating and mounting open. Ask the seller to clarify those details before choosing a configuration. Score incorrect suggestions separately from requests for clarification.',
    links: [
      ['/ai-quoting/benchmark', 'Download the AI quoting benchmark'],
      ['/ai-quoting', 'See enquiry matching'],
      ['/quote-management', 'Review a draft quote'],
    ],
  },
  'b2b-wholesale': {
    headline: 'What is B2B wholesale? A guide to selling in bulk',
    title: 'What Is B2B Wholesale? Bulk Pricing and Orders',
    description:
      'See how businesses buy in bulk, agree on wholesale prices and reorder by case. Follow one purchase from a distributor to a retail buyer.',
    question: 'Is the cheapest unit price the best bulk purchase?',
    example:
      'A shop needs 80 units at $5 each. Ordering 100 unlocks a $4.50 unit price. The larger order costs $450 today, compared with $400 for 80. The decision depends on whether the next 20 units will sell before another delivery is due.',
    links: [
      ['/b2b-pricing', 'Test a quantity discount'],
      ['/b2b-ecommerce-for-distributors', 'Follow a wholesale reorder'],
    ],
  },
  'b2b-order-management-software-distributors': {
    headline: 'B2B order management for distributors with split shipments',
    title: 'B2B Order Management Software for Split Shipments',
    description:
      'Test B2B order management software with one order and two deliveries. Check backorders, invoices and the balance a distributor still needs to ship.',
    question: 'What should the buyer see after the first shipment?',
    example:
      'A buyer orders 50 valves. The warehouse ships 32 on Monday and 18 on Thursday. Check the open quantity on Tuesday, then confirm that the second shipment clears the remaining 18. The combined invoice quantities should equal the original order.',
    links: [
      ['/order-management', 'Follow a split order'],
      ['/invoicing-and-collections', 'Check the invoice balance'],
    ],
  },
  'electrical-distributor-order-processing-case-study': {
    headline: 'Order automation for electrical distributors handling RFQs',
    title: 'Electrical Distributor RFQs From Enquiry to Quote',
    description:
      'Check an electrical enquiry for cable sizes, reel lengths and missing units before quoting. Compare product matching with a downloadable RFQ test.',
    question: 'Which line should a sales rep check first?',
    example:
      'A request for 300 metres of 2.5 mm² cable gives a length and conductor size. A second line asking for “three red rolls” gives neither. Before a price goes on the second line, the rep needs a cable specification and the length per roll. Keep that line open while pricing the known item.',
    links: [
      ['/ai-quoting/benchmark', 'Test ambiguous enquiry lines'],
      ['/quote-management', 'Trace a quote revision'],
    ],
  },
}

export function guideTest(post: { slug: string; title: string }) {
  const guide = guides[post.slug]
  return guide?.headline === post.title ? guide : undefined
}

export const guideRelease = '2026-12-19'

// The search snippet and worked example are part of the web page. Preserve a later CMS edit.
export function guideLastModified(post: { slug: string; title: string; updatedAt: string }) {
  if (guideTest(post) && Date.parse(post.updatedAt) < Date.parse(guideRelease)) return guideRelease
  return post.updatedAt
}
