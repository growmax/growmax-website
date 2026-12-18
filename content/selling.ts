import type { Story } from './types'
// Treat these as separate buyer intents. A manufacturer managing a channel
// and a distributor replenishing an account ask different commercial questions.
export const selling: Story[] = [
  {
    path: '/b2b-ecommerce-for-manufacturers',
    label: 'For manufacturers',
    title: 'B2B ecommerce for manufacturers and OEMs',
    description:
      'Give dealers, service engineers and internal sales teams a way to order replacement parts and request project quotes alongside your existing ERP.',
    kicker: 'B2B ecommerce for manufacturers',
    headline: 'Sell the machine.',
    accent: 'Keep the parts business.',
    lead: 'Make routine spares easy for a dealer to reorder. Give your sales desk the technical enquiries that need a conversation. Keep your ERP team in control of what moves between systems.',
    art: 'factory',
    example: 'A dealer needs a replacement seal today and a bid for a new installation by Friday.',
    steps: [
      [
        'Separate the two requests',
        'Give the dealer a signed-in catalogue for familiar parts. Send the equipment enquiry to the sales desk with the original specifications.',
      ],
      [
        'Check the revision',
        'Compare the seal’s part number and suffix with the machine details. A person confirms compatibility before approving a substitute.',
      ],
      [
        'Agree the ERP boundary',
        'For an SAP project, decide where customer IDs, stock and accepted orders are maintained. Reconcile the ERP reference before anyone enters a second order.',
      ],
    ],
    faqs: [
      [
        'How do manufacturers handle a mix of dealer orders and project quotes?',
        'Let dealers order the items they know, then route requests that need commercial review through a quotation. Sales can revise the scope before converting the accepted quote to an order.',
      ],
      [
        'Can the portal work alongside SAP ECC?',
        'Yes. Schwing Stetter connected a Growmax spare parts portal to SAP ECC. Each implementation needs an agreed interface and testing with the manufacturer’s own data.',
      ],
      [
        'What should we bring to a manufacturer demo?',
        'Bring an anonymised parts list, a dealer account structure and an example of a quote that required approval. Include a material code that has changed since the previous purchase.',
      ],
    ],
    related: ['/revenue-platform/partner-commerce', '/solutions/spare-parts-ecommerce', '/sap-integration'],
  },
  {
    path: '/b2b-ecommerce-for-distributors',
    label: 'For distributors',
    title: 'Wholesale Ordering Platform for B2B Distributors',
    description:
      'See how a wholesale ordering platform connects online reorders, sales rep orders and buyer apps. Check pack sizes, short shipments and payments by account.',
    kicker: 'Wholesale ordering platform',
    headline: 'One trade account.',
    accent: 'Three ways to order.',
    lead: 'Let wholesale buyers reorder online, in the customer app or through a rep. Give the sales desk one account history to check before taking another order.',
    art: 'shop',
    example:
      'A branch orders 20 boxes of 50 fasteners every month. This time, the warehouse can send 14 boxes today.',
    steps: [
      [
        'Start from the repeat basket',
        'The buyer selects familiar products in the customer app. Confirm that the request is for 20 boxes, or 1,000 fasteners, before placing the order.',
      ],
      [
        'Check what can leave today',
        'Agree a partial delivery of 14 boxes, or 700 fasteners. The other six boxes, or 300 fasteners, remain open on the same order.',
      ],
      [
        'Follow the outstanding balance',
        'Check the invoice against the goods supplied. Allocate the payment you received and give the rep the outstanding amount before the next visit.',
      ],
    ],
    faqs: [
      [
        'What is a wholesale ordering platform?',
        'A wholesale ordering platform lets trade customers buy in business quantities at their account terms. In Growmax, a buyer can reuse a list, reorder in the mobile app or ask a rep for help. The distributor checks packs, prices and availability and follows the order through delivery.',
      ],
      [
        'How should we handle a change in pack size?',
        'Check how many units the buyer needs before repeating the old box count. If a supplier replaces a 50-pack with a 40-pack, a buyer needing 1,000 pieces will need 25 boxes instead of 20. Agree the revised quantity and price before dispatch.',
      ],
      [
        'Can customers and reps both take part in wholesale ordering?',
        'Yes. A buyer can place a self-service order and a rep can take an order for that customer. Check recent orders first to avoid entering the same basket twice.',
      ],
      [
        'What happens when the usual quantity is unavailable?',
        'The desk can review stock, discuss a partial shipment and record a fulfilment for available items. Check open purchase orders before promising the remainder.',
      ],
      [
        'What should we measure in a wholesale ordering pilot?',
        'Track the time from receiving a list to confirming the order, how often staff need to correct a pack and the number of repeat orders buyers complete themselves. Include one failed stock check so you know who contacts the buyer and how the desk records the shortfall.',
      ],
      [
        'Can Minori find wholesale accounts that have stopped ordering?',
        'Ask for accounts with repeat orders followed by a gap. Review the order dates with a rep who knows the buyer’s usual cycle before following up.',
      ],
    ],
    related: ['/b2b-ecommerce', '/sales-order-booking-app', '/invoicing-and-collections'],
  },
  {
    path: '/revenue-platform/partner-commerce',
    label: 'Partner commerce',
    title: 'Partner sales management for B2B dealer networks',
    description:
      'Manage distributor enquiries, dealer quotes and repeat orders with a partner commerce platform. See Growmax customer examples from Siemens and OBO Bettermann.',
    kicker: 'Partner commerce',
    headline: 'Give every dealer',
    accent: 'a sales desk.',
    lead: 'Give partners a place to request a price, confirm a repeat order and check progress. Your team can spend more time on bids that need technical or commercial judgement.',
    art: 'shop',
    example:
      'A distributor wants a revised quantity on an open bid and needs the regular replenishment shipped today.',
    steps: [
      [
        'Identify the account',
        'Confirm which company and delivery location the request belongs to. Check that the buyer has the appropriate account access.',
      ],
      [
        'Keep the bid separate',
        'Revise the project quotation and send it through the required review. Let the routine replenishment follow the normal order path.',
      ],
      [
        'Give the partner an answer',
        'Look up the current sales order and fulfilments. Use the order reference when the buyer asks where the outstanding goods are.',
      ],
    ],
    faqs: [
      [
        'What is partner commerce?',
        'Partner commerce is how a manufacturer or distributor enables dealers and resellers to request quotes, place orders and follow fulfilment through a digital channel.',
      ],
      [
        'Who has used Growmax for partner commerce?',
        'Siemens used Growmax for a partner network across four countries. OBO Bettermann used a partner portal for dealer quotations and orders.',
      ],
      [
        'Is a dealer portal the same as a public online store?',
        'A dealer portal is organised around business accounts, authorised buyers and trade workflows. A public store can also let visitors browse before signing in.',
      ],
    ],
    related: ['/customers', '/dealer-portal-software', '/b2b-ecommerce-for-manufacturers'],
  },
  {
    path: '/sales-order-booking-app',
    label: 'Order booking app',
    title: 'FMCG order booking app for distributor sales reps',
    description:
      'See how a field rep takes a store order, checks case quantities, handles limited connectivity and follows up before the next FMCG sales visit.',
    kicker: 'Mobile order booking',
    headline: 'Book the order',
    accent: 'before you leave.',
    lead: 'Turn a shelf check into a sales order during the visit. Reps can review the outlet’s history, check case quantities and keep a draft when the signal drops.',
    art: 'phone',
    example: 'A hotel adds three cases of sparkling water after the rep has finished the route.',
    steps: [
      [
        'At the outlet',
        'Open the account and compare the previous basket with what is left on the shelf. Record cases and individual units carefully.',
      ],
      [
        'Back online',
        'Sync queued work and verify the submitted order. Check current availability before promising a delivery slot.',
      ],
      [
        'Between visits',
        'The hotel can reorder in the customer app. At the next visit, the rep checks recent orders before adding more stock.',
      ],
    ],
    faqs: [
      [
        'What is an FMCG order booking app?',
        'It lets sales reps capture retailer orders at the outlet, including items, pack sizes and quantities. The distributor’s desk then processes the submitted order.',
      ],
      [
        'What if reception drops during the visit?',
        'Work with previously loaded data and queue the order for sync. Reconnect and check the order’s status before entering it again.',
      ],
      [
        'Can outlets order between rep visits?',
        'Yes. A buyer can use the customer app or B2B store to place a top-up order. Review the order history before the next visit.',
      ],
    ],
    related: ['/sales-rep-app', '/industries/food-beverage', '/customer-app'],
  },
  {
    path: '/quote-management',
    label: 'Quote management',
    title: 'B2B quotation management software for sales teams',
    description:
      'Prepare quotations from RFQs, check selling units and approval requirements, revise a quotation and turn the agreed lines into a B2B sales order.',
    kicker: 'Quotation management software',
    headline: 'From the first RFQ',
    accent: 'to the accepted price.',
    lead: 'Keep the original enquiry close while sales checks the product, quantity and terms. Give the buyer a clear quotation and carry the agreed lines into the order.',
    art: 'doc',
    example: 'The contractor changes the cable quantity after receiving a quote. Stock has changed too.',
    steps: [
      [
        'Review the enquiry',
        'Attach the list for Minori to interpret or enter lines yourself. Resolve unclear units and check the right customer before saving the draft.',
      ],
      [
        'Record the change',
        'Update the requested quantities and check the new totals. Confirm validity, the delivery promise and any required approval before sharing.',
      ],
      [
        'Convert the agreed quote',
        'Check stock again when the buyer accepts. Convert the correct quotation to a sales order so the lines and agreed prices stay together.',
      ],
    ],
    faqs: [
      [
        'Can I create a quote without AI?',
        'Yes. A sales user can build a quotation directly in Growmax. Minori can help prepare a draft from a buyer’s request when the team wants that assistance.',
      ],
      [
        'What needs checking before sending a quotation?',
        'Confirm the customer, product and pack, requested quantity, price, applicable taxes, payment terms, validity period and the availability you are prepared to promise.',
      ],
      [
        'Does creating a draft send a quote to the buyer?',
        'No. The rep can check a saved draft internally. Sharing the quotation with a buyer is a separate action, subject to any approval requirements.',
      ],
    ],
    related: ['/ai-quoting', '/order-management', '/invoicing-and-collections'],
  },
  {
    path: '/invoicing-and-collections',
    label: 'Invoicing & collections',
    title: 'B2B invoicing and payment collection tracking',
    description:
      'Track invoiced sales, partial payments and outstanding balances in Growmax. Give field reps a clear record to check during a collections visit.',
    kicker: 'Invoicing and collections',
    headline: 'What’s shipped?',
    accent: 'What’s still owed?',
    lead: 'A delivered order can still have an open balance. Give sales and the collections team the invoice, payments and remaining amount to discuss with the buyer.',
    art: 'doc',
    example: 'A buyer pays $400 against a $614.40 invoice. The rep is visiting tomorrow.',
    steps: [
      [
        'Check the invoice',
        'Compare the invoiced items with the order and the actual fulfilment. Confirm which invoice the buyer included in the remittance.',
      ],
      [
        'Allocate the receipt',
        'Record the $400 payment and apply it to the correct invoice. Leave the remaining $214.40 outstanding until the next receipt.',
      ],
      [
        'Prepare the next call',
        'Review the open balance, due date and disputes with the account owner. A partial payment alone does not close the invoice.',
      ],
    ],
    faqs: [
      [
        'How does Growmax track a partial payment?',
        'Apply a payment to the relevant invoice. The unpaid portion remains visible so the next person knows how much is outstanding.',
      ],
      [
        'How should a sales rep handle a disputed delivery?',
        'Check which items shipped, identify the affected invoice and bring the discrepancy to the operations team before asking the customer to pay.',
      ],
      [
        'Do we still need an accounting system?',
        'Yes. Growmax handles sales documents and payment allocation. Your accounting system remains responsible for the general ledger, bank reconciliation and financial statements.',
      ],
    ],
    related: ['/order-management', '/sales-rep-app', '/b2b-ecommerce-for-distributors'],
  },
]
