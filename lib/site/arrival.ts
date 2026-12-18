// Keep this entirely in the current page. Only return known story keys.
// No referrer, query value, location or visitor ID is written to the page or stored.
// Each position on the road has a question, evidence and a route to the example.
// Keep the promise and the two main calls to action stable throughout a crossing.
const enquiry = {
  line: 'An enquiry at 2am?',
  detail: 'Ridgeline.xlsx · 3 lines received',
  job: 'enquiry',
} as const
const draft = { line: 'A quote by 9am?', detail: '$614.40 draft ready for review', job: 'draft' } as const
const due = { line: 'A missed reorder?', detail: 'Northline · 14 days overdue', job: 'reorder' } as const
const quiet = {
  line: 'A buyer gone quiet?',
  detail: 'Find regulars inactive for 60 days',
  job: 'marketing',
} as const
type Stop = { line: string; detail: string; job: 'enquiry' | 'draft' | 'reorder' | 'marketing' | 'rule' }
type Story = { text: string; stops: readonly [Stop, Stop, Stop, Stop] }
export const openings = {
  quote: {
    text: 'Your AI teammate works alongside sales and marketing to turn B2B enquiries into quotes and spot buyers to win back.',
    stops: [enquiry, draft, due, quiet],
  },
  assistant: {
    text: 'Your AI teammate for B2B sales and marketing works with real products, buyer prices and order history in Growmax.',
    stops: [{ ...enquiry, line: 'A list with no SKUs?' }, draft, due, quiet],
  },
  reorder: {
    text: 'Your AI teammate helps sales and marketing catch missed reorders, find regulars who’ve gone quiet and prepare repeat quotes.',
    stops: [
      due,
      { ...due, line: 'Who needs a call?', detail: 'Cable reels · Every 28 days' },
      quiet,
      { ...draft, line: 'A repeat quote?' },
    ],
  },
  marketing: {
    text: 'Minori checks buying patterns for your sales and marketing teams. See which regulars have stopped ordering and who to call first.',
    stops: [quiet, due, enquiry, draft],
  },
  commerce: {
    text: 'Give buyers their own prices, day or night. Your AI teammate helps sales and marketing handle custom quotes and repeat orders.',
    stops: [{ ...enquiry, line: 'An after-hours RFQ?' }, draft, due, quiet],
  },
  knowledge: {
    text: 'See how we’re connecting Knowledge Hub to quoting so Minori can flag the extra 50 metres before you send a price.',
    stops: [
      { line: 'A 350 m enquiry?', detail: 'Preview · 350 m of cable', job: 'rule' },
      { line: 'Full reels only?', detail: 'Catalogue · 100 m per reel', job: 'rule' },
      { line: 'How many reels?', detail: '4 reels × $108.00 = $432.00', job: 'rule' },
      { line: 'An extra 50 m?', detail: 'Check with your buyer first', job: 'rule' },
    ],
  },
  reps: {
    text: 'Your AI teammate matches enquiries to the catalogue and drafts priced quotes for your sales reps to review between visits.',
    stops: [{ ...enquiry, line: 'Your rep’s on site?' }, draft, due, quiet],
  },
  sap: {
    text: 'Connect SAP to B2B ordering in Growmax. Minori helps your sales team price enquiries and catch missed reorders.',
    stops: [{ ...enquiry, line: 'A buyer needs a price?' }, draft, due, quiet],
  },
} as const satisfies Record<string, Story>

export type Opening = keyof typeof openings
const campaigns = new Map<string, Opening>([
  ['quote', 'quote'],
  ['quoting', 'quote'],
  ['ai-quoting', 'quote'],
  ['rfq', 'quote'],
  ['enquiry-to-quote', 'quote'],
  ['ai', 'assistant'],
  ['marketing', 'marketing'],
  ['win-back', 'marketing'],
  ['reorder', 'reorder'],
  ['reorders', 'reorder'],
  ['repeat-sales', 'reorder'],
  ['knowledge', 'knowledge'],
  ['knowledge-hub', 'knowledge'],
  ['b2b-ecommerce', 'commerce'],
  ['ecommerce', 'commerce'],
  ['dealer-portal', 'commerce'],
  ['sales-rep-app', 'reps'],
  ['field-sales', 'reps'],
  ['reps', 'reps'],
  ['sap', 'sap'],
  ['sap-integration', 'sap'],
])
const aiReferrals = new Set([
  'chatgpt.com',
  'chat.openai.com',
  'claude.ai',
  'gemini.google.com',
  'grok.com',
  'perplexity.ai',
  'copilot.microsoft.com',
])

export function arrival(search: URLSearchParams, referrer: string, origin: string): Opening {
  for (const name of ['for', 'utm_campaign', 'utm_content']) {
    const key = search.get(name)?.toLowerCase().replaceAll('_', '-')
    const known = key && campaigns.get(key)
    if (known) return known
  }
  const source = search.get('utm_source')?.toLowerCase() ?? ''
  if (
    aiReferrals.has(source) ||
    ['chatgpt', 'gemini', 'claude', 'grok', 'perplexity', 'copilot'].includes(source)
  )
    return 'assistant'
  if (source === 'linkedin') return 'reps'
  if (referrer) {
    try {
      const url = new URL(referrer)
      if (url.origin === origin) return campaigns.get(url.pathname.split('/')[1]) ?? 'quote'
      const host = url.hostname.replace(/^www\./, '')
      if (aiReferrals.has(host)) return 'assistant'
      if (host === 'linkedin.com' || host === 'lnkd.in') return 'reps'
      if (host === 'sap.com' || host.endsWith('.sap.com')) return 'sap'
    } catch {
      /* Missing or unusable referral information gets the standard story. */
    }
  }
  return 'quote'
}

// Illustration, not a geolocation estimate. The visitor can choose another starting scene.
export function openingLight(hour: number, start?: string | null) {
  const chosen = ['spring', 'summer', 'autumn', 'winter'].indexOf(start ?? '')
  if (chosen >= 0) return chosen
  if (hour < 5 || hour >= 20) return 3
  if (hour < 11) return 0
  return hour < 16 ? 1 : 2
}
