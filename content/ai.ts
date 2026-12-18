import { quoteTerms } from './pricing'
import type { Story } from './types'

// Product evidence below refers to the Growmax build used by the local workspace, 3844e19465.
export const ai: Story[] = [
  // Sources: apps/api/src/modules/catalog-copilot/{skills/quote-draft.skill,tools/quotes.pack,tools/catalog.pack,jobs/agent-templates/registry}.ts
  {
    path: '/minori-ai',
    label: 'Meet Minori',
    title: 'Minori AI for B2B Quotes, Orders and Product Data',
    description:
      'Meet Minori, the AI teammate in Growmax. Turn buyer enquiries into priced quotes, check stock, prepare orders and keep your wholesale catalog up to date.',
    kicker: 'Minori AI',
    headline: 'Meet Minori,',
    accent: 'your AI teammate.',
    lead: 'Minori works alongside your sales and marketing teams around the clock. Turn an enquiry into a priced quote, check stock and spot regular buyers who are overdue for a reorder.',
    art: 'van',
    example:
      'A contractor calls from a job site. They need the same cable as last time, twice as many rolls and a price for the larger quantity.',
    steps: [
      [
        'Find the last order',
        'Ask Minori which cable the contractor bought. Check the product code and roll length against the order while the buyer is still on the line.',
      ],
      [
        'Price the new quantity',
        'Ask for a quote with twice as many rolls. Growmax checks the current price and any quantity breaks that apply. Your rep can see how the total was calculated.',
      ],
      [
        'Check what you can supply',
        'Ask which warehouse has enough cable. Review the quote, save it and convert it to a sales order when the buyer accepts.',
      ],
    ],
    faqs: [
      [
        'What can Minori do with a supplier catalog?',
        'Attach a supplier file and ask Minori to organize the products, pack sizes and variants. Review the proposed catalog entries together before adding them to Growmax.',
      ],
      [
        'Can Minori work while my team is away?',
        'Yes. Set up a scheduled agent to check for overdue reorders or prepare a weekly sales review. You choose the schedule and the work it can do.',
      ],
      [
        'How does Minori differ from a general AI assistant?',
        'Minori can work with the records your role can access in Growmax. A quote starts with an actual buyer and catalog items. Growmax calculates the amounts and gives you a proposal you can save directly to the customer’s account.',
      ],
    ],
    related: ['/ai-quoting', '/minori-ai/commerce-agents', '/minori-ai/connect'],
  },

  // Sources: apps/api/src/modules/catalog-copilot/{tools/quotes.pack,executors/quote.executor,copilot-proposal.service}.ts and apps/web-vite/src/components/catalog-copilot/copilot-panel.tsx
  {
    path: '/minori-ai/how-it-works',
    label: 'How Minori works',
    title: 'How Minori AI Checks Prices and Handles Approvals',
    description:
      'Follow a quote from a plain-language request to a saved record. See how Growmax checks permissions, resolves product codes and handles price changes.',
    kicker: 'How Minori works',
    headline: 'See the numbers',
    accent: 'before you approve.',
    lead: 'Minori finds the buyer and products. Growmax calculates prices, discounts and taxes. You can inspect the full quote before saving it to the customer’s account.',
    art: 'doc',
    example:
      '“Quote Ridgeline Construction Group for 12 rolls of ELEC-1053, valid for 14 days.” The buyer calls back and asks for 24 rolls while you’re reviewing the quote.',
    steps: [
      [
        'Check the match',
        'Minori looks up the customer and product code. If two accounts match the name, choose the right one before pricing the request.',
      ],
      [
        'Change the quantity',
        'Ask Minori to revise the quote to 24 rolls. Check the selling unit, unit price, discounts, taxes and total on the updated proposal.',
      ],
      [
        'Save the approved quote',
        'Growmax checks the prices again when you save. If a price has changed, you see the difference and can review the new amount before it takes effect.',
      ],
    ],
    faqs: [
      [
        'Can I ask about a product without changing it?',
        'Yes. A stock check or a question about past orders only reads records. Creating a quote is a separate action with its own review.',
      ],
      [
        'What if an item has no price in the requested currency?',
        'Growmax flags the line. Your team needs to set a price in that currency or choose a currency in which the product is priced.',
      ],
      [
        'Does a reply in chat count as approval?',
        'No. Use the controls on the proposal to approve and save the work. You can also reject it or ask Minori for a revision. Your usual Growmax permissions still apply.',
      ],
    ],
    related: ['/ai-quoting', '/minori-ai/connect', '/pricing'],
  },

  // Sources: docs/developers/05-mcp.md and apps/api/src/modules/mcp/{mcp-access-policy,oauth-provider,connected-apps.service}.ts
  {
    path: '/minori-ai/connect',
    label: 'Connect your AI assistant',
    title: 'Connect Growmax to ChatGPT and Claude with MCP',
    description:
      'Ask ChatGPT or Claude about Growmax stock, quotes and orders through MCP. Sign in with your Growmax account and choose what the assistant can access.',
    kicker: 'Minori and connected assistants',
    headline: 'Your sales records,',
    accent: 'in your chat.',
    lead: 'Already working in ChatGPT or Claude? Connect your Growmax workspace to look up products, stock and orders in the conversation you have open.',
    art: 'phone',
    example:
      '“Find Ridgeline’s last order for cable. Which warehouse has enough for us to supply the same quantity again?”',
    steps: [
      [
        'Connect your workspace',
        'Add your hosted Growmax workspace address followed by /mcp as a custom connector. Ask your administrator for the address if you’re unsure.',
      ],
      [
        'Choose what to share',
        'Sign in to Growmax, check the organization and review the requested access. Start with read access for questions about stock, orders and outstanding quotes.',
      ],
      [
        'Bring back a decision',
        'Ask for the previous order number and the stock available today. With permission to create quotes, you can also request a priced proposal and review it before saving.',
      ],
    ],
    faqs: [
      [
        'What is MCP?',
        'The Model Context Protocol is a way for an AI assistant to use tools in another application. A Growmax connection lets the assistant look up authorized records as you work.',
      ],
      [
        'Do I need to connect an outside assistant to use Minori?',
        'No. Minori is built into Growmax. The connector is optional and requires a compatible assistant with access to custom connections.',
      ],
      [
        'Can a connected assistant reach more accounts than my rep can?',
        'No. Growmax checks both the permissions of the signed-in user and the access granted to the connection. Your rep can disconnect the assistant when the work is done.',
      ],
    ],
    related: ['/minori-ai', '/minori-ai/how-it-works', '/revenue-platform'],
  },

  // Sources: apps/api/src/modules/catalog-copilot/jobs/{agent-templates/registry,copilot-jobs.service,copilot-jobs.runner}.ts
  {
    path: '/minori-ai/commerce-agents',
    label: 'AI commerce agents',
    title: 'AI Commerce Agents for Manufacturers and Distributors',
    description:
      'Set Minori to check repeat orders, report on sales or watch stock levels. See how scheduled and event-based AI commerce agents work in Growmax.',
    kicker: 'AI commerce agents',
    headline: 'Give Minori',
    accent: 'a regular job.',
    lead: 'Ask Minori a question once, or set an agent to check the same thing on a schedule. An agent can also start when something happens, like stock reaching a reorder point.',
    art: 'factory',
    example:
      'It’s Monday morning. Before the sales meeting, you need last week’s largest orders, the change in revenue and the quotes still open.',
    steps: [
      [
        'Choose the work',
        'Start with Weekly sales review. It compares the last two weeks of orders and sales, checks the quote pipeline and identifies the customers who bought the most.',
      ],
      [
        'Set the timing',
        'New agents start paused. Pick a day, time and time zone, check which tools the agent can use, then switch it on.',
      ],
      [
        'Run the meeting from the report',
        'Open the latest run and inspect the orders behind a change in sales. Give the team a specific account to discuss while the figures are in front of you.',
      ],
    ],
    faqs: [
      [
        'What is an AI commerce agent?',
        'It’s a set of instructions Minori runs against your Growmax records on a schedule or in response to a business event. The result can be a report or a proposed change for review.',
      ],
      [
        'Can an agent prepare a quote?',
        'Yes. Reorder nudge looks for regular buyers who are overdue, checks their usual products and quantities and prepares repeat quotes for the sales team to review.',
      ],
      [
        'Do all agents run on a timer?',
        'No. Low-stock reorder can start when an item reaches its reorder point. It checks outstanding purchase orders before proposing a new one. Available agents depend on your permissions and the features enabled in your workspace.',
      ],
    ],
    related: ['/ai-teammates/sales', '/ai-teammates/marketing', '/ai-teammates/operations'],
  },

  // Sources: apps/web-vite/src/components/catalog-copilot/use-copilot-session.ts and apps/api/src/modules/catalog-copilot/{agent/attachment-preread,skills/quote-draft.skill,tools/quotes.pack,executors/quote.executor}.ts
  {
    path: '/ai-quoting',
    label: 'AI quoting',
    title: 'AI Quoting Software for B2B Enquiries and RFQs',
    description:
      'Upload a buyer’s RFQ in Excel, CSV or a text-based PDF. Minori suggests catalogue matches and Growmax applies customer prices for a rep to review.',
    kicker: 'AI quoting software',
    headline: 'Upload an enquiry.',
    accent: 'Review a quote.',
    lead: 'Turn a buyer’s spreadsheet or PDF into a priced draft, even when the request has no product codes. Minori suggests matches. Your rep checks the items and customer prices before sending.',
    art: 'doc',
    example:
      'Ridgeline Construction Group wants four rolls of cable, 16 breakers and 12 junction boxes. The buyer sends descriptions without item codes and asks for a quote valid for two weeks.',
    steps: [
      [
        'Start with the buyer’s file',
        'Attach the enquiry and ask Minori to prepare a quote for Ridgeline, valid for 14 days. Minori reads the descriptions and quantities and suggests items from the catalogue.',
      ],
      [
        'Resolve the exceptions',
        'Check that the breaker is a 32A Type B and that each roll contains 100 metres. The buyer wrote “IP66 box” without a size. Ask for the dimensions before selecting the 100 × 100 mm option.',
      ],
      [
        'Review the priced lines',
        'Compare the quote with the original request. Check quantities, discounts, taxes and validity. Save the approved quote and open it again when the buyer is ready to order.',
      ],
    ],
    faqs: [
      [
        'What does AI quoting software do for a distributor?',
        'AI quoting software reads a request for quotation (RFQ) and proposes products and quantities from the seller’s catalogue. In Growmax, Minori prepares the lines. Growmax calculates the selling price, discounts and taxes from the customer and product records. A rep decides whether the offer is ready.',
      ],
      [
        'Which files can I use for a request for quotation?',
        'With file parsing enabled, Minori can read Excel workbooks (.xlsx), CSV files and text-based PDFs. Use one item per row with description, quantity, unit and specifications. For a scanned drawing, provide the key dimensions in text and have a specialist verify the match.',
      ],
      [
        'Can I use a buyer’s own part numbers?',
        'Yes. Use the buyer’s description, dimensions and quantities. Review each suggested item and selling unit. If a match is unclear, choose the right product before pricing.',
      ],
      [
        'How is the sample RFQ subtotal calculated?',
        'At the example account rates, four cable reels at $108 total $432. Sixteen breakers at $8.70 add $139.20. Twelve boxes at $3.60 add $43.20. The draft subtotal is $614.40 before tax. Check the unit on every line before relying on the total.',
      ],
      [
        'How many AI credits does it take to quote an uploaded enquiry?',
        quoteTerms +
          ' Enter your expected monthly document and quote counts in the pricing calculator. A quote that a rep enters manually uses no Minori drafting credits.',
      ],
      [
        'Do I have to retype the quote as an order?',
        'No. Open the accepted quote and choose Convert to Sales Order. Review stock, quantities and delivery details before confirming the order.',
      ],
    ],
    related: ['/quote-management', '/b2b-pricing', '/order-management', '/pricing'],
  },

  // Sources: apps/api/src/modules/catalog-copilot/jobs/agent-templates/registry.ts (Reorder nudge) and tools/quotes.pack.ts
  {
    path: '/ai-teammates/sales',
    label: 'Minori for sales',
    title: 'AI Sales Teammate for B2B Reorders and Repeat Quotes',
    description:
      'Spot wholesale buyers who are overdue for their next order. Minori checks buying patterns and prepares repeat quotes from products they already buy.',
    kicker: 'Minori for sales',
    headline: 'Who’s due to',
    accent: 'order again?',
    lead: 'A buyer who orders every fortnight just missed a Friday. Minori, your AI sales teammate, checks the last order and prepares a repeat quote for your rep to review.',
    art: 'goods',
    example:
      'A contractor usually buys cable ties every other Friday. Three Fridays have passed since the last order. Your rep wants the usual quantities and a current price before calling.',
    steps: [
      [
        'Find the missed order',
        'Set Reorder nudge to check the last six months of sales each weekday morning. It looks for regular buyers who have gone longer than usual between orders.',
      ],
      [
        'Build a familiar basket',
        'Minori checks which products each buyer orders most often, in what quantities and whether you still sell them. The proposed quote uses items the buyer has purchased before.',
      ],
      [
        'Give the rep a starting point',
        'Review the last order date and proposed quote together. Your rep can check stock, adjust the quantity after the call and save the agreed lines.',
      ],
    ],
    faqs: [
      [
        'How does Minori decide when a buyer is overdue?',
        'Reorder nudge compares the time since the last order with the buyer’s own pattern. A weekly buyer and a quarterly buyer have different rhythms.',
      ],
      [
        'Will every overdue customer get a quote?',
        'The standard agent starts with up to five regular customers per run, longest overdue first. It prepares proposals for your team to check. The customer receives nothing from this check.',
      ],
      [
        'Does a repeat quote copy last year’s price?',
        'No. Order history supplies the products and quantities. Growmax prices the new quote using the current rules for that customer and volume.',
      ],
    ],
    related: ['/ai-quoting', '/ai-teammates/marketing', '/minori-ai/commerce-agents'],
  },

  // Sources: apps/api/src/modules/catalog-copilot/{jobs/agent-templates/registry,tools/shape.pack,tools/orders.pack}.ts (Lost-customer watch)
  {
    path: '/ai-teammates/marketing',
    label: 'Minori for marketing',
    title: 'AI for B2B Customer Retention and Win-Back Planning',
    description:
      'Find regular customers who have stopped ordering. Minori turns buying history into a weekly list of lapsed accounts your sales and marketing teams can review.',
    kicker: 'Minori for marketing',
    headline: 'Find the regulars',
    accent: 'who went quiet.',
    lead: 'One customer ordered samples once. Another bought cartons every week, then stopped. Minori, your AI marketing teammate, finds the regulars your team should win back first.',
    art: 'shop',
    example:
      'A packaging distributor has two customers who last bought in March. One ordered samples once. The other used to buy cartons every week. Which account would you call first?',
    steps: [
      [
        'Set a weekly check',
        'Start with Lost-customer watch. Each Monday, the standard report looks for customers who ordered several times before going quiet for at least 60 days.',
      ],
      [
        'See what the gap means',
        'Review the last order date, past buying frequency and approximate spend for each account. Check past orders for seasonal patterns before acting on the gap.',
      ],
      [
        'Choose the next conversation',
        'Open an account and ask Minori which products the buyer used to order. Marketing can decide which buyers to include in a win-back effort and give the rep a specific product to ask about.',
      ],
    ],
    faqs: [
      [
        'What is a B2B win-back list?',
        'It’s a group of previously active customers you want to bring back. In Growmax, the standard watch highlights up to 15 of the most valuable lapsed accounts per run.',
      ],
      [
        'How is this different from a reorder reminder?',
        'Reorder nudge checks each customer’s usual gap and can prepare a repeat quote. Lost-customer watch looks for a fixed period of inactivity and produces a report for your team.',
      ],
      [
        'Does the report contact buyers automatically?',
        'No. The watch identifies customers for review. Your team chooses whom to contact, when to reach out and what to offer.',
      ],
    ],
    related: ['/ai-teammates/sales', '/minori-ai/commerce-agents', '/revenue-platform'],
  },

  // Sources: apps/api/src/modules/catalog-copilot/{jobs/agent-templates/registry,tools/purchase.pack,tools/orders.pack}.ts (Low-stock reorder)
  {
    path: '/ai-teammates/operations',
    label: 'Minori for operations',
    title: 'AI for Inventory Replenishment and Purchase Orders',
    description:
      'Check available stock, incoming orders and supplier history before buying more. Minori can prepare a purchase order when an item hits its reorder point.',
    kicker: 'Minori for operations',
    headline: 'Low on stock?',
    accent: 'Check what’s coming.',
    lead: 'A low shelf can mean you need to buy more. It can also mean a delivery is already on its way. Minori checks open purchase orders before proposing another one.',
    art: 'lift',
    example:
      'The warehouse is down to its last few rolls of cable. Purchasing ordered more yesterday, but the delivery hasn’t arrived yet.',
    steps: [
      [
        'Watch the reorder point',
        'Enable Low-stock reorder in a workspace with stock alerts and purchasing. When stock reaches the threshold, Minori checks what’s on hand and how much is reserved.',
      ],
      [
        'Account for incoming stock',
        'Minori checks open purchase orders for the same item. If an existing order covers the shortfall, the report explains why there’s no new purchase to approve.',
      ],
      [
        'Review the supplier and quantity',
        'If you still need stock, Minori checks the supplier, unit price and quantity increments on your last purchase. Review the proposed purchase order, confirm the price and decide whether to place it.',
      ],
    ],
    faqs: [
      [
        'Can I check stock without setting up an agent?',
        'Yes. Ask Minori for the available quantity of a SKU by warehouse. Use the answer to check a customer request or investigate a shortage.',
      ],
      [
        'What if we’ve never bought the product before?',
        'The standard agent stops and reports that it found no previous purchase. Your buyer picks a supplier for the first order.',
      ],
      [
        'Will a low stock alert commit us to a purchase?',
        'No. Low-stock reorder prepares a proposal. The purchasing team reviews the supplier, quantity and terms before approving the order. This workflow requires access to purchasing.',
      ],
    ],
    related: ['/order-management', '/minori-ai/commerce-agents', '/pricing'],
  },
]
