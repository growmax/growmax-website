type Guide = { question: string; answer: string; docs: string; label: string; task: string }

function guide(task: string, doc: string, label: string, question: string, answer: string): Guide {
  return { question, answer, docs: '/docs/' + doc + '/', label, task }
}

// Buyer questions are shared by the rendered page and the long discovery guide.
export const buyerGuides: Record<string, Guide> = {
  '/dealer-portal-software': guide(
    'customer',
    'customer-portal/buyer-accounts-teams-and-approvals',
    'Set up buyer approvals',
    'What should a dealer be able to do without calling a rep?',
    'A dealer should be able to find the right variant, request a quote, check an order and see what is still due. Try a branch employee placing an order that needs head-office approval. Check that the right person sees it before anything is released.',
  ),
  '/b2b-ecommerce': guide(
    'reorder',
    'customer-portal/how-buyers-order-on-the-portal',
    'See how buyers place orders',
    'What makes a wholesale ordering platform work for repeat buyers?',
    'Take last month’s basket and change a case quantity. Growmax checks the current pack and quantity price. Buyers can review what changed before they order or ask for a revised quote. A buying list saves the items they need without locking them into an old price.',
  ),
  '/sales-rep-app': guide(
    'orders',
    'mobile-apps/the-field-sales-app',
    'Read the field sales guide',
    'How do you test an offline order taking app in the field?',
    'Start a visit with a synced device. Disconnect it, enter a case order, change one quantity and reconnect. Compare the order the rep captured with the one the office received. Check the total and make sure only one order was created.',
  ),
  '/sales-order-booking-app': guide(
    'order',
    'sales/manage-sales-orders',
    'Manage a booked order',
    'What should an FMCG order booking app record at a shop?',
    'For a retailer ordering drinks, twelve bottles and twelve cases mean different deliveries. Capture the store, SKU, sales unit, case count and requested delivery date. Confirm the order reference with the retailer so a second rep can check what was already booked.',
  ),
  '/customer-app': guide(
    'reorder',
    'mobile-apps/the-buyer-mobile-app',
    'See the buyer mobile app',
    'Should a buyer use the B2B ordering app or the rep app?',
    'Buyers use the customer app to order for their own business. A field rep visits many businesses and takes orders on their behalf. Test the same reorder both ways and confirm that the customer can identify it in their order history.',
  ),
  '/purchase-order-management': guide(
    'supply',
    'purchasing/create-and-manage-purchase-orders',
    'Create a purchase order',
    'How do you avoid buying the same shortfall twice?',
    'Compare stock on hand, committed quantities and open purchase orders by delivery date. If you need 50 units on Friday, have 20 free and expect 25 on Thursday, the gap is five. Check the supplier’s date before deciding how much to order.',
  ),
  '/order-management': guide(
    'order',
    'sales/manage-sales-orders',
    'Manage a sales order',
    'How does a sales order differ from a purchase order?',
    'The buyer issues a purchase order. The seller records what it has agreed to supply on a sales order. Keep the buyer’s PO reference with the order so the two teams can reconcile a change, a short delivery or an invoice against the original request.',
  ),
  '/inventory-management': guide(
    'stock',
    'inventory/view-stock-levels',
    'Check stock by warehouse',
    'Can the sales rep promise all the stock on the shelf?',
    'Start with the warehouse that will ship the order. Check reservations, open demand and incoming deliveries before offering a date. If a second branch has stock, allow for the transfer time and confirm which team will arrange it.',
  ),
  '/solutions/spare-parts-ecommerce': guide(
    'enquiry',
    'catalog/products-and-variants',
    'Set up products and variants',
    'How do you quote a spare part when the number has changed?',
    'Keep the original reference on the enquiry. Find the replacement and check the model, revision and unit against the manufacturer’s documentation. If a mounting kit is required, include it as a separate line. Get a technical review before offering a substitute.',
  ),
  '/ai-quoting': guide(
    'enquiry',
    'sales/create-and-send-quotes',
    'Create and send a quote',
    'How does AI quoting software handle an RFQ without SKUs?',
    'Upload a spreadsheet or text-based PDF with descriptions and quantities. Minori proposes catalogue matches, and Growmax calculates the prices. A rep can check an uncertain unit or missing size before saving a draft. The buyer receives a quote only after the team decides to send it.',
  ),
  '/quote-management': guide(
    'quote',
    'sales/create-and-send-quotes',
    'Review the quoting steps',
    'What should change when a buyer revises one line?',
    'Compare the new quantity with the original pack and price tier. Review the total and validity date before sending the revision. When the buyer accepts, match their purchase order to the agreed lines so the warehouse works from the correct quantity.',
  ),
  '/invoicing-and-collections': guide(
    'payment',
    'sales/allocate-payments-to-invoices',
    'Apply a customer payment',
    'What if one payment covers several invoices?',
    'Compare the bank receipt with the buyer’s remittance. For a payment of $900 against invoices of $600 and $500, allocating $600 to the first and $300 to the second leaves $200 open. Check the balance before contacting the buyer.',
  ),
  '/b2b-ecommerce-for-manufacturers': guide(
    'customer',
    'customer-portal/give-your-buyers-a-self-service-portal',
    'Set up a dealer portal',
    'How can manufacturers support dealers that still order through reps?',
    'Start with a single dealer branch and one repeat product line. Let the dealer handle routine purchases online and keep unusual specifications with the rep. Compare the order reference, pack size and delivery address at the factory before inviting the rest of the network.',
  ),
  '/b2b-ecommerce-for-distributors': guide(
    'reorder',
    'catalog/units-of-measure-and-packs',
    'Configure cases and units',
    'What should a distributor ask in a wholesale ecommerce demo?',
    'Bring a repeat order containing full cases and loose units. Ask the buyer to change one quantity and the rep to check current availability. Then trace the same order through a partial delivery. Count every time someone has to type a line again.',
  ),
  '/minori-ai': guide(
    'enquiry',
    'getting-started/manage-minori-chats-and-rules',
    'Manage Minori chats and rules',
    'Where should an AI sales teammate start?',
    'Give Minori an enquiry that a rep has already quoted. Compare the proposed products, units and missing details with the checked quote. Start with human review. For repeat work, agree when a scheduled task should run and which actions the team authorizes.',
  ),
  '/ai-teammates/sales': guide(
    'quiet',
    'analytics/explore-analytics-reports',
    'Explore sales reports',
    'Which late reorder deserves a call today?',
    'Compare the buyer’s usual order interval with the last delivery and any orders still open. A late shipment can look like lost demand. Ask the rep to resolve that shipment before suggesting more stock.',
  ),
  '/ai-teammates/marketing': guide(
    'reorder',
    'customers-and-suppliers/manage-customers',
    'Check customer records',
    'Who belongs in a wholesale reorder campaign?',
    'Start with buyers who repeatedly purchase the product and have passed their normal reorder date. Check recent deliveries, active orders and contact preferences. Exclude accounts with unresolved service issues and let the rep review the remaining list.',
  ),
  '/ai-teammates/operations': guide(
    'supply',
    'purchasing/receive-goods-with-a-grn',
    'Record a delivery from a supplier',
    'When is an incoming delivery ready to sell?',
    'A supplier promise and a warehouse receipt are different events. Compare the purchase order with the quantity received and inspect any discrepancy. Confirm the quantity that is actually available before offering a delivery date.',
  ),
  '/revenue-platform': guide(
    'order',
    'sales/ship-and-track-orders',
    'Follow a shipment',
    'What connects a quote, a delivery and a payment?',
    'Trace one buyer PO through the sale. The quote records what was offered, the order records what the seller agreed to supply, and the shipment records what left the warehouse. Match the invoice and receipt separately. A paid invoice can still have goods outstanding.',
  ),
  '/revenue-platform/partner-commerce': guide(
    'customer',
    'customers-and-suppliers/approve-new-customer-signups',
    'Review a new dealer account',
    'What should a manufacturer confirm before giving a dealer access?',
    'Match the applicant to the correct trading company and check who may act for it. Identify the buyer, purchasing manager and delivery locations. Test a routine reorder and a project quote with that dealer before inviting the rest of the partner network.',
  ),
  '/minori-ai/how-it-works': guide(
    'quote',
    'sales/create-and-send-quotes',
    'Check a quotation',
    'How can I verify the price Minori proposes?',
    'Use a known account and one variant. Check the selling unit and quantity against the enquiry. Compare the proposed discount, tax and total with the same lines entered by hand. If a rate changes during review, inspect the updated proposal before saving.',
  ),
  '/minori-ai/connect': guide(
    'stock',
    'developers/mcp',
    'Read the MCP connection guide',
    'Which task should we try first in a connected assistant?',
    'Start with a read-only stock question about one SKU and one warehouse. Check that the answer separates available units from reserved units. Compare it with the record in Growmax under the same login before adding tools that can propose a change.',
  ),
  '/minori-ai/commerce-agents': guide(
    'reorder',
    'getting-started/manage-minori-chats-and-rules',
    'Review Minori settings',
    'What should we check before scheduling a reorder review?',
    'Pick a repeat buyer whose history you understand. Compare the proposed reorder with the last purchase, any open delivery and the usual interval. Decide which rep will review exceptions and choose a time zone that puts the result in front of that rep before calls begin.',
  ),
  '/industries/electrical-distributors': guide(
    'enquiry',
    'sales/create-and-send-quotes',
    'Build a contractor quote',
    'How do I check a bill of quantities before a tender deadline?',
    'Mark each line as matched, awaiting clarification or excluded. Start with the lines that could change the total most, such as reel length and pack count. Return the clarification list to the estimator while the sales desk checks pricing on confirmed items.',
  ),
  '/industries/building-materials': guide(
    'quote',
    'sales/ship-and-track-orders',
    'Record a site delivery',
    'What happens if one job site delays delivery?',
    'Keep a separate delivery promise for each address. If the hotel takes only 60 of its 80 sheets, the hotel still needs 20. The school’s 40 sheets and six rolls of tape belong to the other site. Check these quantities against the site references before dispatch.',
  ),
  '/industries/industrial-manufacturing': guide(
    'customer',
    'customer-portal/give-your-buyers-a-self-service-portal',
    'Set up self-service for dealers',
    'Which parts belong in a dealer’s repeat catalogue?',
    'Start with stable part numbers, defined packs and fitment the dealer can verify. Send requests involving an unknown machine revision, substitute component or new assembly to the technical sales desk. Test both paths with the same dealer before expanding the range.',
  ),
  '/industries/food-beverage': guide(
    'reorder',
    'mobile-apps/the-buyer-mobile-app',
    'See mobile ordering for buyers',
    'How does a rep check a top-up between store visits?',
    'Before building the usual basket, check the outlet’s latest orders and deliveries. Three cases of sparkling water might be an extra weekend purchase or part of the weekly restock. Confirm the next delivery date and the quantity still needed with the manager.',
  ),
  '/industries/automotive-aftermarket': guide(
    'products',
    'catalog/manage-product-attributes',
    'Define part specifications',
    'How do you reduce wrong-part orders when two references look alike?',
    'Ask for the complete manufacturer reference and the dimensions that distinguish the variants. Have the garage confirm fitment against its own service information. For the next order, keep the confirmed reference on the part record and check it again if the vehicle changes.',
  ),
  '/industries/plumbing-hvac': guide(
    'stock',
    'inventory/view-stock-levels',
    'Check available stock',
    'Is a warehouse transfer fast enough for a counter pickup?',
    'Compare the installer’s departure time with the earliest transfer arrival. If the transfer arrives after the installer leaves, check a second counter that can supply the complete list. Confirm the pickup location with the contractor before anyone sets out.',
  ),
  '/industries/industrial-fasteners': guide(
    'products',
    'catalog/set-prices-and-quantity-tiers',
    'Configure quantity tiers',
    'How can a buyer compare the quoted cost per fastener?',
    'Divide the box price after applicable discounts by the number of pieces in that box. Check the finish and thread before comparing it with a loose-piece price. Record the minimum order separately so a low unit price does not hide the cost of surplus stock.',
  ),
  '/industries/janitorial-sanitation': guide(
    'reorder',
    'customer-portal/how-buyers-order-on-the-portal',
    'Review the buyer ordering steps',
    'What should change when a site replaces its dispensers?',
    'Have the site supervisor verify the new refill and order one suitable pack. After checking it on site, update the shared buying list for that location. Review the other facilities separately in case they still use the original dispensers.',
  ),
  '/industries/chemical-distributors': guide(
    'quote',
    'catalog/units-of-measure-and-packs',
    'Define container sizes',
    'How can a buyer compare a drum offer with a can price?',
    'Compare the same product grade on a common volume basis. Divide each container price by its litres, then account for freight and any deposit in the delivered cost. A 200 L drum holds the volume of 40 five-litre cans. Confirm the buyer can receive that format.',
  ),
  '/industries/packaging-distributors': guide(
    'quote',
    'catalog/set-prices-and-quantity-tiers',
    'Review quantity pricing',
    'What if the larger print run has a lower unit price?',
    'Compare the total price for each run against the cartons the buyer expects to use before the artwork changes. Include setup, freight and storage where applicable. The larger run only saves money if the usable cartons justify the extra spend.',
  ),
  '/industries/pump-valve': guide(
    'enquiry',
    'catalog/products-and-variants',
    'Organise service kit variants',
    'How do we keep one uncertain seal kit from delaying maintenance?',
    'Ask the planner which machines can be serviced independently. Quote the verified kits separately if the buyer agrees. Keep the uncertain suffix with the engineer’s request and obtain the confirmed reference before promising the remaining kit for shutdown.',
  ),
  '/industries/safety-ppe': guide(
    'customer',
    'customer-portal/buyer-accounts-teams-and-approvals',
    'Set up purchasing approval',
    'What should purchasing compare when the shift size changes?',
    'Compare the previous and proposed quantities by variant. Medium rises by two boxes and large rises by three. XL stays at one. Verify the units per box and the delivery site before reviewing the new basket total against the buyer’s spending authority.',
  ),
}

export function demoTask(path: string) {
  if (buyerGuides[path]) return buyerGuides[path].task
  if (/sap|corevist/.test(path)) return 'sap'
  if (/approvals|portal|partner/.test(path)) return 'customer'
  if (/pricing|quote/.test(path)) return 'quote'
  if (/inventory|warehouse/.test(path)) return 'stock'
  if (/mobile|orders/.test(path)) return 'orders'
  return 'enquiry'
}
