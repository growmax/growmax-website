import type { Story } from './types'

export const commerce: Story[] = [
  // Sources: apps/customer-portal/components/quick-order/UploadTab.tsx, apps/api/src/modules/customer-portal/customer-portal.service.ts, docs/engineering/domains/{buying-lists,quotes}.md
  {
    path: '/b2b-ecommerce',
    label: 'B2B ecommerce',
    title: 'B2B Ecommerce Platform for Wholesale Ordering',
    description:
      'Give wholesale buyers their account prices, quick ordering by CSV and saved buying lists. See how a B2B ecommerce platform handles quotes and repeat orders.',
    kicker: 'B2B ecommerce platform',
    headline: 'Turn a buying list',
    accent: 'into a cart.',
    lead: 'Give each trade buyer a store with their prices and pack sizes. They can paste product codes, upload a CSV, request a quote or reorder from a previous purchase.',
    art: 'shop',
    example:
      'A café group keeps its weekly supplies in a spreadsheet. In Quick Order, the buyer spots a line for individual cups where the kitchen meant cases.',
    steps: [
      [
        'Bring the list',
        'Paste codes and quantities or upload a CSV. Growmax checks the list against your catalog and flags products it can’t identify.',
      ],
      [
        'Check the packs',
        'Review the selling unit, minimum quantity and price on each matched line. Change a quantity to see the applicable volume discount.',
      ],
      [
        'Choose how to buy',
        'Add the items to the cart. Buyers can check out or request a quote when you offer that option. Save a regular basket as a shared buying list.',
      ],
    ],
    faqs: [
      [
        'What is a B2B ecommerce platform?',
        'A B2B ecommerce platform lets businesses sell to other businesses online. A buyer signs in under a trading account, sees eligible products and prices, then requests a quote or places an order. In Growmax, sales reps can also serve that account and check the resulting orders.',
      ],
      [
        'Can I keep my wholesale catalog private?',
        'Yes. Turn off guest browsing to require sign-in before buyers can browse your store. You can also choose whether to show inventory.',
      ],
      [
        'Does a saved list lock in an old price?',
        'No. A buying list saves products, packs and quantities. Growmax calculates current prices when a buyer opens the list.',
      ],
      [
        'When should a buyer use Quick Order instead of sending an RFQ?',
        'Use Quick Order for known product codes, packs and quantities. For a request such as “a replacement seal for the original pump”, send the description and model to the sales team. A rep can use Minori to prepare a quote and resolve uncertainties before checkout.',
      ],
      [
        'Can we test wholesale pricing before inviting a customer?',
        'Use two sample accounts with different terms. Order the same variant just below a quantity break and again at the break. Compare both line totals with the approved price sheet. Have the buyer and rep check the same selling unit before opening the store.',
      ],
      [
        'How can Minori help a returning buyer?',
        'A signed-in buyer can ask Minori for items from a past order. The buyer reviews the suggestions and can add them to the cart before checkout.',
      ],
    ],
    related: ['/dealer-portal-software', '/b2b-ecommerce-for-distributors', '/customer-app', '/ai-quoting'],
  },

  // Sources: apps/sales-app/src/services/{order,quote,visit}.service.ts, apps/sales-app/app/minori/[sessionId].tsx, docs/engineering/surfaces/sales-app.md
  {
    path: '/sales-rep-app',
    label: 'Sales rep app',
    title: 'Sales Rep App for Field Sales and Offline Order Booking',
    description:
      'Plan customer visits, quote from the catalog and capture wholesale orders offline. Growmax helps field sales reps see what synced and what needs attention.',
    kicker: 'Field sales and order booking',
    headline: 'Take the order',
    accent: 'on the spot.',
    lead: 'Give field reps a mobile sales app for customer visits, quotes and orders. They can keep working from a synced catalog even when the signal drops.',
    art: 'phone',
    example:
      'A dealer asks for another case of filters in a basement stockroom with no signal. The rep edits the order downstairs and checks its status back outside.',
    steps: [
      [
        'Plan the visit',
        'Open the day’s route and select the customer. With a connection, ask Minori what the account ordered last time before walking in.',
      ],
      [
        'Quote or take the order',
        'Pick the right products and packs. Prepare a quote if the buyer needs approval or capture the sale while you’re together.',
      ],
      [
        'Check what went through',
        'Offline orders wait on the device. When the signal returns, check the final total. If the order can’t go through, the app shows the rep why.',
      ],
    ],
    faqs: [
      [
        'Does the sales rep app work offline?',
        'Reps can work with previously synced data and queue orders for submission. Live stock checks, Minori and final server confirmation require a connection.',
      ],
      [
        'What happens if a price changes during the visit?',
        'Treat the offline total as an estimate. If the total or discount changes when the order syncs, the rep can see the difference on the order.',
      ],
      [
        'Can a rep change an order before it syncs?',
        'Yes. Edits to an unsent local order update the queued order. If the rep cancels it before submission, there’s nothing to submit.',
      ],
    ],
    related: ['/ai-quoting', '/order-management', '/customer-app'],
  },

  // Sources: apps/buyer-app/src/hooks/useReorder.ts, apps/buyer-app/src/lib/minoriHandoff.ts, apps/buyer-app/src/screens/orders/OrderPaymentCard.tsx, docs/engineering/surfaces/buyer-app.md
  {
    path: '/customer-app',
    label: 'Customer app',
    title: 'B2B Ordering App for Distributors and Wholesale Buyers',
    description:
      'Give customers a branded mobile ordering app. Buyers can reorder a past basket at current prices, pick a delivery address and check their payment balance.',
    kicker: 'B2B customer ordering app',
    headline: 'Reorder right',
    accent: 'from the aisle.',
    lead: 'Put your wholesale catalog on your customer’s phone. Buyers can repeat an order, adjust quantities and check out while they’re still counting stock.',
    art: 'phone',
    example:
      'A store manager opens last Friday’s drinks order. The shelves are full of sparkling water but low on juice. She removes the water and changes the juice quantity before checkout.',
    steps: [
      [
        'Start from a familiar order',
        'Open an earlier order and choose Reorder. Growmax adds available items to the active cart and calls out price changes or skipped products.',
      ],
      [
        'Fill the gaps',
        'Ask Minori for another item and review the suggested products. The buyer chooses when to add them, then checks the pack sizes and quantities.',
      ],
      [
        'Pick the destination',
        'Confirm the delivery address and payment option at checkout. Open the order later to check its status and any balance due.',
      ],
    ],
    faqs: [
      [
        'Can buyers start on the web and finish on mobile?',
        'Yes. The customer app and web store share the cart for the same buyer and delivery context. Reopening the cart refreshes it with the latest changes.',
      ],
      [
        'Does tapping Reorder place another order?',
        'No. It adds eligible lines to the cart at current prices. The buyer can edit the basket before placing an order.',
      ],
      [
        'Can the app carry our brand?',
        'Yes. A branded app build can use your name, icon and colors. Confirm the branding and publishing options for your plan before launch.',
      ],
    ],
    related: ['/b2b-ecommerce', '/sales-rep-app', '/pricing'],
  },

  // Sources: apps/api/src/modules/customer-approvals/customer-approvals.service.ts, apps/customer-portal/components/approvals/ApprovalsPageClient.tsx, docs/engineering/surfaces/customer-portal-api.md
  {
    path: '/dealer-portal-software',
    label: 'Dealer portal',
    title: 'Dealer Portal Software for Manufacturers and Distributors',
    description:
      'Let dealers request quotes, place orders and check invoices. Set branch access and let a dealer’s own manager approve purchases above a spending limit.',
    kicker: 'Dealer portal software',
    headline: 'Let dealers order',
    accent: 'on their terms.',
    lead: 'Give dealers a private place to request quotes, reorder stock and check invoices. With buyer approvals enabled, a branch can handle routine purchases while head office reviews larger ones.',
    art: 'shop',
    example:
      'A branch buyer adds a new product range to the usual restock. The basket crosses the buyer’s limit, so the dealer’s purchasing manager gets a request to review.',
    steps: [
      [
        'Set up the account',
        'Add the dealer’s team and delivery addresses. Assign buyers to the branches they cover and designate who can approve purchases.',
      ],
      [
        'Route larger baskets for approval',
        'When a configured checkout limit applies, Growmax holds the request for the dealer’s approver. An approved checkout can then become a sales order.',
      ],
      [
        'Keep the paperwork close',
        'Buyers can check shipment details, look up invoices and download a statement without waiting for a rep to pull the records.',
      ],
    ],
    faqs: [
      [
        'What is dealer portal software for manufacturers?',
        'Dealer portal software gives authorised resellers access to a manufacturer’s catalogue, quotations, orders and account documents. A dealer can check a spare part, accept an eligible quote and follow delivery. The manufacturer’s sales team can help with a new specification or a disputed price.',
      ],
      [
        'Who approves an order over the buyer’s limit?',
        'A designated approver or administrator on the dealer’s own account reviews the request. The seller receives an order only after approval and successful checkout.',
      ],
      [
        'Can a branch buyer see every order?',
        'With active branches, standard buyers see orders for their assigned branches and orders they entered. Account administrators can see all orders. Quotes, invoices and balances are shared across the dealer account.',
      ],
      [
        'How do I test branch access before inviting the dealer network?',
        'Create sample logins for two branches and an account administrator. Place an order at each location. Check what each user can find by order number and which documents are shared. If branch finances must stay separate, agree the account structure before importing customers.',
      ],
      [
        'Which plans include buyer spending approvals?',
        'Growth and Scale include buyer approvals. A dealer administrator can designate who reviews requests. In the approval example a $614.40 basket needs review against the branch’s $500 limit, even though it falls below the individual’s $700 limit.',
      ],
      [
        'Can a dealer turn a quote into an order?',
        'Yes. A buyer can add a purchase order number when accepting an eligible quote, then place the order from that quote in the portal.',
      ],
    ],
    related: ['/b2b-ecommerce', '/order-approvals', '/customers', '/order-management'],
  },

  // Sources: apps/api/src/modules/quotes/quotes.conversion-pricing.spec.ts, apps/api/src/modules/catalog-copilot/tools/orders.pack.ts, docs/engineering/domains/orders.md
  {
    path: '/order-management',
    label: 'Order management',
    title: 'B2B Order Management Software for Distributors',
    description:
      'Convert a quote at the agreed price, check stock and credit, and ship an order in parts. See what’s left to deliver on each wholesale order.',
    kicker: 'B2B sales order management',
    headline: 'One order.',
    accent: 'Two deliveries.',
    lead: 'Turn a quote into a sales order at the agreed price. Check available stock and credit, send what’s ready and track the quantities still owed to the buyer.',
    art: 'van',
    example:
      'A contractor needs cable for the morning crew. The switchgear can wait until Friday. The rep wants to know exactly what the warehouse can release today.',
    steps: [
      [
        'Carry over the agreement',
        'Convert the accepted quote into a sales order at the quoted prices. Check the customer’s terms and the stock needed to confirm the order.',
      ],
      [
        'Review what can ship',
        'Ask Minori to prepare a shipment for the cable lines. Compare the remaining quantity with reserved stock and investigate any shortfall before approving.',
      ],
      [
        'Finish the order',
        'Record the first shipment, then return to the same order for the outstanding items. Buyers can check tracking details in the portal when a carrier provides them.',
      ],
    ],
    faqs: [
      [
        'What does B2B order management software track?',
        'B2B order management software tracks what a seller agrees to supply, what has shipped and what remains open. In Growmax, staff can follow the customer’s accepted quote into a sales order, record each fulfilment and compare invoices with the payments received.',
      ],
      [
        'How does a partial shipment affect an open order?',
        'Suppose a buyer orders 42 breakers and receives 24. The remaining 18 stay open. If a second shipment covers 12, the warehouse still owes six. Check the original order before creating another one, so the same six units do not enter demand twice.',
      ],
      [
        'Does a catalog price change affect an accepted quote?',
        'Conversion keeps the quoted price. If the current price has changed, Growmax records the difference in the audit history.',
      ],
      [
        'Can we check credit before confirming an order?',
        'Yes. For orders on credit terms, Growmax checks the customer’s credit exposure at confirmation. Going beyond the limit requires the appropriate override permission.',
      ],
      [
        'How do we handle a shortage that requires a supplier purchase?',
        'Check available stock and outstanding supplier orders. With purchasing enabled, staff can create a linked purchase order from eligible unshipped sales lines. Review the suggested quantity against incoming stock before ordering. Confirm the supplier date before promising the rest to the buyer.',
      ],
      [
        'What if the customer no longer wants the balance?',
        'On eligible orders, close the unfulfilled quantity on the affected lines. The shipped portion stays on the original order.',
      ],
    ],
    related: [
      '/ai-quoting',
      '/inventory-management',
      '/purchase-order-management',
      '/invoicing-and-collections',
    ],
  },

  // Sources: apps/api/src/modules/{inventory/inventory.service.ts,catalog-copilot/tools/inventory.pack.ts,catalog-copilot/tools/orders.pack.ts}, docs/engineering/domains/inventory.md
  {
    path: '/inventory-management',
    label: 'Inventory management',
    title: 'Multi-Warehouse Inventory Management for Distributors',
    description:
      'Check available and reserved stock by warehouse, review proposed transfers with Minori and trace the stock movements behind each inventory change.',
    kicker: 'Multi-warehouse inventory management',
    headline: 'What can we',
    accent: 'promise today?',
    lead: 'A shelf can look full when the stock is already spoken for. Check each warehouse before promising a customer the next delivery.',
    art: 'lift',
    example:
      'A contractor needs another reel of cable. The local depot has one left, but it’s reserved. Before placing a rush order, the rep checks what the main warehouse can spare.',
    steps: [
      [
        'Look up the exact SKU',
        'Ask Minori to check stock by warehouse. Compare available and reserved quantities for the variant the buyer needs.',
      ],
      [
        'Review a transfer',
        'Ask Minori to prepare a transfer between warehouses. Check the source, destination and quantities on the proposal before anyone approves the move.',
      ],
      [
        'Follow the stock',
        'Look up the movement history to see what left the source warehouse and what arrived at the destination. The same reference connects both entries.',
      ],
    ],
    faqs: [
      [
        'How much stock can I transfer?',
        'Growmax subtracts reserved units from the stock on hand at the source warehouse. The transfer needs enough available stock to cover the requested quantity.',
      ],
      [
        'Can I set a reorder point?',
        'Yes. Set a threshold for the item at its warehouse so the team can spot low stock. Review demand and expected deliveries before raising a purchase order.',
      ],
      [
        'Can Minori correct a stock discrepancy?',
        'A team member with the right permission can ask Minori to propose a quantity adjustment and give a reason. The review shows the current and projected stock before approval.',
      ],
    ],
    related: ['/purchase-order-management', '/order-management', '/minori-ai'],
  },

  // Sources: apps/api/src/modules/orders/purchase-order-source.ts, apps/api/src/modules/catalog-copilot/tools/purchase.pack.ts, apps/api/src/modules/grn/grn.service.ts, docs/engineering/domains/{orders,fulfilment}.md
  {
    path: '/purchase-order-management',
    label: 'Purchase orders',
    title: 'Purchase Order Management Software for Distributors',
    description:
      'Build a purchase order from unshipped sales order lines, track supplier deliveries and create a purchase invoice from the goods received.',
    kicker: 'Purchase order management',
    headline: 'Which customer is',
    accent: 'waiting on this?',
    lead: 'Link a supplier purchase order to the sale it supports. A rep can see the expected date and purchasing can see which customer needs the delivery.',
    art: 'goods',
    example:
      'A supplier delivers the pump housings but leaves out the seals. The receiving team records the housings, and the buyer can see exactly which line is still due.',
    steps: [
      [
        'Start from the sale',
        'Open an eligible sales order and create a purchase order from its unshipped lines. Check existing purchase orders and available stock before choosing how much to buy.',
      ],
      [
        'Review the supplier order',
        'Check the supplier, costs, quantities and expected date. For routine replenishment, you can also ask Minori to prepare a purchase order from catalog items.',
      ],
      [
        'Receive what arrives',
        'Record the quantities you accept on a goods receipt. The purchase order shows partial or complete receipt. Start the purchase invoice from the receipt.',
      ],
    ],
    faqs: [
      [
        'Does the purchase order draft account for earlier orders to suppliers?',
        'It starts with the unshipped quantity. Check the linked purchase orders and adjust the draft for stock you already have or have on the way.',
      ],
      [
        'What if the products come from different suppliers?',
        'If preferred suppliers differ, Growmax leaves the supplier blank. Select a supplier and keep the lines it can supply. Create a separate purchase order for the other items.',
      ],
      [
        'Can the sales rep see what purchasing paid?',
        'The purchase order link on a sale shows the order number, status and expected date. Access to the supplier order and its costs depends on the rep’s purchasing permissions.',
      ],
    ],
    related: ['/order-management', '/inventory-management', '/pricing'],
  },

  // Sources: apps/customer-portal/components/products/CatalogPageClient.tsx, apps/customer-portal/components/returns/StartReturnForm.tsx, apps/api/src/modules/customer-portal/customer-portal.service.ts, docs/engineering/domains/buying-lists.md
  {
    path: '/solutions/spare-parts-ecommerce',
    label: 'Spare parts ecommerce',
    title: 'Spare Parts Ecommerce for Manufacturers and Distributors',
    description:
      'Help dealers find parts by SKU, brand and specifications. Quote maintenance lists, check warehouse stock and make repeat orders easier for service teams.',
    kicker: 'Spare parts ecommerce',
    headline: 'Find the part.',
    accent: 'Save the list.',
    lead: 'Give dealers and maintenance teams a searchable aftermarket parts catalog. They can find a known part number, narrow a search by specifications or request a quote for the job.',
    art: 'factory',
    example:
      'A dealer needs replacement seals for a service call. Two seals share the same name. The buyer checks the listed dimensions and material with the technician before ordering.',
    steps: [
      [
        'Find the part',
        'Search by SKU or narrow the catalog by brand and attributes such as size and material. Show the selling unit so buyers can distinguish an individual part from a kit.',
      ],
      [
        'Quote the service list',
        'Give Minori the enquiry list and customer name. Review the proposed catalog matches, confirm the specifications and check stock at the warehouse that will supply the job.',
      ],
      [
        'Prepare for the next service',
        'A dealer can save the cart as a shared buying list for the next service interval. The team can reuse the list and adjust quantities for the equipment on site.',
      ],
    ],
    faqs: [
      [
        'How should a manufacturer organize a spare parts catalog?',
        'Start with the part numbers customers already use. Group parts by family and add consistent units, product images and filterable specifications. Keep distinct variants for parts that look alike but serve different uses.',
      ],
      [
        'Can a technician confirm compatibility in the store?',
        'Buyers can compare the specifications you publish. For a part that depends on a machine’s serial number or revision, have your team verify fit against the manufacturer’s specification before accepting the order.',
      ],
      [
        'What if a dealer orders the wrong part?',
        'The dealer can start a return request from the portal for an eligible purchase. Your team reviews the request under your returns policy.',
      ],
    ],
    related: ['/dealer-portal-software', '/ai-quoting', '/inventory-management'],
  },

  // Sources: apps/api/src/modules/catalog-copilot/tools/{documents,quotes,invoices}.pack.ts, docs/engineering/domains/{orders,invoicing-and-payments}.md, docs/engineering/integrations/zoho.md
  {
    path: '/revenue-platform',
    label: 'Platform overview',
    title: 'AI Sales and Commerce Platform for B2B Teams',
    description:
      'Connect your B2B store, sales reps and dealer network in Growmax. See how Minori turns an enquiry into a quote your team can carry through to payment.',
    kicker: 'AI sales and commerce platform',
    headline: 'From the first enquiry',
    accent: 'to the next order.',
    lead: 'Growmax connects sales reps, dealers and buyers through one catalog. Minori, your AI teammate, turns enquiries into quotes for review and helps you check what still needs to ship or be paid.',
    art: 'van',
    example:
      'A dealer sends a parts list. A field rep agrees on the quantities. The office needs the exact quote the dealer accepted, and the warehouse needs to know which items to ship first.',
    steps: [
      [
        'Quote from the enquiry',
        'Upload the list and tell Minori who’s buying. Review the products, quantities, discounts and tax before approving the quote draft. Growmax calculates the amounts using your pricing rules.',
      ],
      [
        'Give the buyer a choice',
        'A buyer can place an order against an accepted quote in the portal. Reps can also take orders in the field, and regular buyers can reorder from the customer app.',
      ],
      [
        'See what’s outstanding',
        'Check what shipped, create an invoice from the order and apply collections to the invoice. Ask Minori to look up the invoice when the dealer calls about a balance.',
      ],
    ],
    faqs: [
      [
        'What does Growmax do beyond an online store?',
        'It gives reps a place to quote and take orders, connects those orders to inventory and purchasing, and tracks invoices and collections. The buyer can come back through the store or customer app.',
      ],
      [
        'Can I use Minori on the entry plan?',
        'Yes. Every plan includes Minori. The number of included AI credits, the business features available and each user’s permissions determine what they can do.',
      ],
      [
        'Can we connect an existing inventory system?',
        'Growth and Scale support a connection to Zoho Inventory. For other systems, map the records you need to exchange. Growmax API access and webhooks require Scale. Confirm integration costs separately.',
      ],
    ],
    related: ['/ai-quoting', '/b2b-ecommerce', '/pricing'],
  },
]
