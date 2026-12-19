import { plans } from '@/content/pricing'

// Describe a first task that is available on the suggested plan. An integration
// requires separate scoping even when a subscription includes API access.
const intents = {
  quote: [
    'Price your first enquiry',
    'Give Minori a buyer’s list. Check the matched products and quantities, then save your quote.',
    'Solo',
  ],
  sales: [
    'Find your next reorder',
    'Add a buyer’s order history and ask Minori which items they may need again.',
    'Solo',
  ],
  marketing: [
    'Bring a quiet buyer back',
    'Ask Minori which regular buyers have stopped ordering and review their last purchase.',
    'Solo',
  ],
  stock: [
    'Check stock before you quote',
    'Add your products and quantities, then ask Minori what you can promise a buyer.',
    'Solo',
  ],
  pricing: [
    'Set your first quantity break',
    'Add a product, choose a selling unit and check the price at two different quantities.',
    'Solo',
  ],
  portal: [
    'Give a dealer a place to reorder',
    'Set up a buyer account, choose the products they can see and check their ordering experience.',
    'Solo',
  ],
  rep: [
    'Take an order on a visit',
    'Open your sales rep app, choose a buyer and build a basket from your catalogue.',
    'Solo',
  ],
  quoteOrder: [
    'Turn a quote into an order',
    'Start with a buyer and a few items. Check the terms before converting the accepted quote into a sales order.',
    'Solo',
  ],
  invoices: [
    'See what a buyer still owes',
    'Record a payment against an invoice and check the remaining balance before following up.',
    'Solo',
  ],
  approvals: [
    'Set up buyer approvals',
    'Choose who can place a dealer order and who must approve it before it reaches your team.',
    'Growth',
  ],
  purchasing: [
    'Plan your next purchase',
    'Compare stock with open orders, choose a supplier and prepare a purchase order.',
    'Growth',
  ],
  integration: [
    'Plan your SAP connection',
    'Start with one order and identify the fields your ERP needs. Scale includes API access. SAP implementation is scoped separately.',
    'Scale',
  ],
  team: [
    'Get your sales team selling together',
    'Give reps access to the same catalogue and orders that your buyers use online.',
    'Commerce',
  ],
  parts: [
    'Help buyers find the right part',
    'Add part numbers, descriptions and selling units, then build a quote from a buyer’s list.',
    'Solo',
  ],
  platform: [
    'Open your B2B store',
    'Add a product and a buyer. Check the price they see and place your first order together.',
    'Solo',
  ],
} as const

export function signupIntent(path: string) {
  const match = (pattern: RegExp) => pattern.test(path)
  const key = match(/sap-integration|corevist|sap-commerce/)
    ? 'integration'
    : match(/order-approvals/)
      ? 'approvals'
      : match(/purchase-order|ai-teammates\/operations/)
        ? 'purchasing'
        : match(/order-management/)
          ? 'quoteOrder'
          : match(/quote-management|ai-quoting|^\/minori-ai/)
            ? 'quote'
            : match(/sales-rep|order-booking|pepperi|skynamo/)
              ? 'rep'
              : match(/marketing/)
                ? 'marketing'
                : match(/ai-teammates\/sales/)
                  ? 'sales'
                  : match(/inventory/)
                    ? 'stock'
                    : match(/invoicing/)
                      ? 'invoices'
                      : match(/spare-parts|automotive-aftermarket/)
                        ? 'parts'
                        : match(/b2b-pricing/)
                          ? 'pricing'
                          : match(/dealer-portal|customer-app|partner-commerce/)
                            ? 'portal'
                            : match(/revenue-platform|customers|for-manufacturers|for-distributors/)
                              ? 'team'
                              : 'platform'
  const [title, detail, name] = intents[key]
  const plan = plans.find((p) => p.name === name)!
  return { title, detail, plan }
}
