import { plans } from './pricing'
import { featurePages } from './featurePages'
import { selling } from './selling'
import { proofPages } from './proof'
import { ai } from './ai'
import { commerce } from './commerce'
import { industries } from './industries'
import { vendors } from './comparisons'
export const stories = [...commerce, ...selling, ...ai, ...industries]
export const hubs = [
  [
    '/',
    'Home',
    'Growmax | B2B Ecommerce and AI Sales for Distributors',
    'Turn B2B enquiries into priced quotes with Minori, your 24/7 AI sales agent. Sell through B2B ecommerce, a field sales app and a customer ordering app.',
  ],
  [
    '/industries',
    'Industries',
    'B2B ecommerce by industry',
    'See how distributors and manufacturers sell electrical supplies, building materials, industrial parts, food and other wholesale products with Growmax.',
  ],
  [
    '/revenue-platform/compare',
    'Compare platforms',
    'Compare B2B ecommerce and AI sales platforms',
    'Compare Growmax with SAP Commerce Cloud, Corevist, WizCommerce, Proton AI and other platforms using a real quote, distributor order or collections task.',
  ],
  [
    '/blog',
    'Growmax Intelligence',
    'Growmax Intelligence | B2B ecommerce and wholesale guides',
    'Practical guides to pricing, spare parts, purchasing, AI in sales, field ordering and B2B ecommerce for distributors and manufacturers.',
  ],
  [
    '/pricing',
    'Pricing',
    'Growmax pricing and AI credit calculator',
    `Solo starts at US$${plans[0].price} per month. Compare all four Growmax plans, check staff and buyer limits, and calculate your Minori credits and top-ups.`,
  ],
  [
    '/demo',
    'Book a demo',
    'Growmax demo for B2B quoting, dealer portals and orders',
    'Request a Growmax demo. See Minori quote an enquiry, a dealer approve a purchase or a distributor manage a short shipment and the next reorder.',
  ],
  [
    '/write-for-us',
    'Write for us',
    'Write for Growmax Intelligence',
    'Share original, practical experience in B2B ecommerce, wholesale distribution, industrial sales or supply chain operations. See contributor guidelines.',
  ],
  [
    '/company/about',
    'About',
    'About Growmax | B2B sales and commerce',
    'Meet the team behind Growmax, the AI sales and commerce platform for distributors and manufacturers, and Minori, its AI teammate.',
  ],
  [
    '/privacy',
    'Privacy',
    'Privacy policy',
    'How Growmax collects, uses and protects personal information in its sales and commerce services.',
  ],
  [
    '/terms-of-service',
    'Terms',
    'Terms of service',
    'Read the terms that apply when using the Growmax platform, including accounts, subscriptions and service access.',
  ],
  [
    '/ai-quoting/benchmark',
    'AI quoting benchmark',
    'AI Quoting Benchmark for Industrial RFQs',
    'Test AI quoting software with nine downloadable Excel and CSV enquiries. See all 21 product decisions, three errors and a scoring guide for distributors.',
  ],
  [
    '/compare/ai-assistants',
    'Growmax and AI assistants',
    'AI quoting with Growmax, ChatGPT, Claude, Gemini or Grok',
    'Learn which wholesale tasks need a catalogue, stock records and approvals, and when a general AI assistant can help you think through a sale.',
  ],
].map(([path, label, title, description]) => ({
  path,
  label,
  title,
  description,
}))
export const pages = [...hubs, ...featurePages, ...proofPages, ...stories, ...vendors]
export const info = (path: string) => pages.find((x) => x.path === path)
export const indexableRoutes = pages.map((p) => ({
  url: p.path,
  priority: p.path === '/' ? 1 : p.path.startsWith('/comparisons/') ? 0.7 : 0.8,
  changeFrequency: 'monthly' as const,
}))
export const homeQuestions: [string, string][] = [
  [
    'What is Growmax?',
    'Growmax is a B2B ecommerce platform for manufacturers and distributors. It connects a dealer portal, sales rep app and customer ordering app with quotes, orders, stock and payments. Minori, the AI teammate in Growmax, reads enquiries and prepares quotes for the sales team to review.',
  ],
  [
    'Can Growmax turn an enquiry spreadsheet into a quote?',
    'Yes. With document access, Minori can find a buyer and match enquiry lines to the catalogue. Growmax calculates the price and shows a proposal for review. Upload a CSV, Excel workbook, text-based PDF or plain text enquiry with descriptions and quantities. Review each match before saving a draft.',
  ],
  [
    'How does Minori’s Knowledge Hub help with B2B quoting?',
    'Knowledge Hub links pages from product catalogues, manuals and datasheets to your SKUs. It extracts rules about quantities, compatibility and selection. Applying these rules directly to a draft quote is in development. The example on this page shows how a full-reel rule could change a quote.',
  ],
  [
    'What can Minori do between orders?',
    'Minori can check buying history, identify repeat buyers who have gone quiet and propose a reorder for review. Scheduled tasks start paused. You decide when they run and which actions are available.',
  ],
  [
    'Can my reps and buyers use the same system?',
    'Yes. Reps can take orders on visits. Buyers can use a web store or customer app. The sales team can check the same customer and order records in Growmax.',
  ],
  [
    'How much does Growmax cost?',
    plans
      .map(
        ({ name, price, credits }) =>
          `${name} costs US$${price.toLocaleString('en-US')} per month with ${credits.toLocaleString('en-US')} AI credits.`,
      )
      .join(' ') + ' Each plan includes Minori.',
  ],
]

// Only include a question where the page renders the same answer for readers.
export const hubQuestions: Record<string, [string, string][]> = {
  '/demo': [
    [
      'What should I bring to a Growmax demo?',
      'Choose a sale that required a second call. A short list of products, quantities and one missing specification is enough. Remove names, contact details, confidential rates and customer identifiers. You can also ask us to use sample data.',
    ],
    [
      'Can I see Minori create a quote from an enquiry?',
      'Choose “Price an enquiry”. Ask us to work through a description without a SKU, check the proposed pack, apply a customer price and review the draft. Bring a change in quantity to test a second price tier.',
    ],
    [
      'How do I evaluate dealer ordering and fulfilment together?',
      'Choose “Review a buyer account” and describe the approval rule during the walkthrough. Ask to follow a dealer purchase from manager approval to a partial shipment, then check which quantities are still due.',
    ],
  ],
  '/revenue-platform/compare': [
    [
      'How should we compare AI quoting software?',
      'Give each vendor the same redacted enquiry and a checked quote. Include a missing size and an outdated part number. Count correctly matched lines, unresolved questions and price differences. Measure the minutes to a quote that a rep can actually send.',
    ],
    [
      'What makes a useful B2B ecommerce comparison?',
      'Try three logins for a single sale. A branch buyer changes a pack quantity, a manager reviews the new total and a warehouse user ships part of the order. Check whether each person can find the same order and see only the records they need.',
    ],
    [
      'How do we compare first-year costs?',
      'Start with a written estimate for your staff, active buyers, warehouses and monthly AI work. Add setup, migration, support and any ERP connection. Check what happens when a new branch joins midway through the year or order volume doubles for a season.',
    ],
  ],
  '/compare/ai-assistants': [
    [
      'Can an AI assistant prepare a quote from a spreadsheet?',
      'An assistant with file access can help organise the rows. For a binding offer, a rep needs the correct customer, approved catalogue variant, selling unit, tax treatment and current price. Check which system calculates those values and where a rep can save the reviewed draft.',
    ],
    [
      'What should we test before connecting an AI assistant to sales data?',
      'Sign in with a rep’s permissions and ask about one assigned customer. Then try to retrieve a restricted record. Check which tools can read orders, which can propose changes and who approves a write. Repeat the test after revoking access.',
    ],
    [
      'Why keep a quotation in Growmax if the conversation started elsewhere?',
      'A saved quotation gives sales and operations a common record of the offer. If the catalogue changes before the buyer accepts, Growmax preserves the quoted price when the team converts that quote into a sales order. The warehouse can then track deliveries against it.',
    ],
  ],
}
