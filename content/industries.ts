import type { Story } from './types'

// Evidence paths below are relative to the product repository. Scenarios are
// illustrative. Optional controls depend on the seller’s setup and permissions.
export const industries: Story[] = [
  // https://www.growmax.io/revenue-platform (OBO Bettermann partner portal)
  // apps/api/src/modules/catalog-copilot/tools/documents.pack.ts
  // apps/api/src/modules/catalog-copilot/tools/quotes.pack.ts
  // apps/api/src/modules/quotes/quotes.conversion-pricing.spec.ts
  // apps/api/src/modules/catalog-copilot/skills/quote-draft.skill.ts
  // apps/customer-portal/components/orders/partial-reorder.ts
  {
    path: '/industries/electrical-distributors',
    label: 'Electrical supplies',
    title: 'B2B Ecommerce & Quoting for Electrical Distributors',
    description:
      'Turn a contractor’s bill of quantities into an electrical quote. Review cable lengths, check branch stock and convert the accepted quote to a sales order.',
    kicker: 'Electrical wholesale ecommerce',
    headline: 'Quote a contractor’s',
    accent: 'parts list.',
    lead: 'A contractor sends a spreadsheet with product descriptions and a few part numbers. Minori reads the enquiry and helps your team match each line to the electrical catalogue in Growmax.',
    art: 'doc',
    example: 'The school needs four reels. One missing measurement could double the cable on the quote.',
    steps: [
      [
        'Read the bill of quantities',
        'Upload the enquiry, identify the contractor and ask Minori to draft a quote. Compare the proposed items with the original description, unit and quantity on each row.',
      ],
      [
        'Resolve the missing length',
        'The contractor confirms 100 m per reel. Select the 100 m variant, check the breakers and junction boxes at the collection branch, then review the line prices and taxes.',
      ],
      [
        'Honour the offer',
        'Convert the accepted quote to a sales order. Growmax carries the quoted prices into the order even if the catalogue prices have moved.',
      ],
    ],
    faqs: [
      [
        'Can I prepare a quote without the contractor knowing our SKUs?',
        'Yes. Give Minori the descriptions and quantities. Include the cable size, reel length and breaker type where available. Have the counter team resolve any uncertain match before sending an offer.',
      ],
      [
        'What files can Minori read for electrical quotes?',
        'Minori can extract tables from Excel workbooks, CSV files and readable PDFs. Check the extracted rows against the original bill of quantities, especially where one description spans several lines.',
      ],
      [
        'Has Growmax built a partner portal for electrical products?',
        'Yes. OBO Bettermann used Growmax for its partner portal. For an electrical wholesale rollout, start with one contractor account and test quote review, repeat orders and branch stock checks together.',
      ],
      [
        'Can a contractor place a repeat order online?',
        'Yes. In the B2B portal, the contractor can select items from a previous order and review the current quantities and prices in the cart.',
      ],
      [
        'Can I check which branch has the breakers?',
        'Yes. Ask Minori to check the exact breaker variant across the warehouses you track in Growmax. Review available stock before promising a collection.',
      ],
      [
        'Does uploading an enquiry create an order?',
        'No. Minori proposes the quote for your review. Saving the quote and converting it to an order are separate decisions.',
      ],
    ],
    related: ['/ai-quoting', '/inventory-management', '/customers'],
  },
  // apps/api/src/modules/quotes/dto/create-quote.input.ts
  // apps/api/src/modules/quotes/quotes.conversion-po-number.spec.ts
  // apps/customer-portal/components/quotes/accept-quote-button.tsx
  // apps/api/src/modules/customer-quotes-portal/customer-quotes-portal.service.ts
  // apps/customer-portal/components/orders/partial-reorder.ts
  // apps/api/src/modules/customer-portal/customer-portal.service.ts
  {
    path: '/industries/building-materials',
    label: 'Building materials',
    title: 'B2B Ecommerce for Building Materials Distributors',
    description:
      'Quote construction materials for multiple job sites. Set freight by destination, capture the contractor’s PO number and keep track of expiring offers.',
    kicker: 'B2B ecommerce for building materials',
    headline: 'What’s the cost',
    accent: 'to each site?',
    lead: 'A branch can supply the same board to two sites and quote different delivery costs. Growmax keeps each project’s quantities, address and offer together for the builder to review.',
    art: 'doc',
    example: 'The hotel needs 80 sheets by Friday. The school has yet to release its purchase order.',
    steps: [
      [
        'Separate the two jobs',
        'Prepare a quote for each site under the contractor’s account. Record the job code in the quote notes and choose the correct delivery address.',
      ],
      [
        'Quote the delivered cost',
        'Include the joint tape only on the school quote. Enter the freight for each destination and set an expiry date on the hotel offer.',
      ],
      [
        'Follow the buyer’s PO',
        'The buyer can enter a purchase order number when accepting the hotel quote online. On conversion, that number follows the sales order through to the invoice.',
      ],
    ],
    faqs: [
      [
        'Can a building materials supplier quote a job before receiving a PO?',
        'Yes. Send the quote to the contractor first. The buyer can supply a purchase order number at acceptance, and the team can then convert the accepted quote to an order.',
      ],
      [
        'Can the contractor have several open quotes?',
        'Yes. Give each job its own quote number, address and notes. Buyers can look up a quote by number in their portal, even when the same product appears on several jobs.',
      ],
      [
        'Can I show a separate delivery charge?',
        'Yes. Add the shipping cost to the quote so the contractor can see the cost of delivering to that site.',
      ],
      [
        'What if a builder comes back after the offer expires?',
        'The portal blocks acceptance of an expired quote. Your sales team can review the current price and issue an updated offer.',
      ],
      [
        'Can a site manager buy more of the same board?',
        'The buyer can select the board from a previous order and change the sheet count. Review current pricing, freight and the destination for the extra delivery.',
      ],
    ],
    related: ['/ai-quoting', '/dealer-portal-software', '/order-management'],
  },
  // https://www.growmax.io/ (Schwing Stetter SAP ECC spares portal)
  // apps/customer-portal/components/quick-order/UploadTab.tsx
  // apps/customer-portal/components/cart/CartSummary.tsx
  // apps/api/src/modules/customer-documents/customer-documents.service.ts
  // apps/api/src/modules/customer-quotes-portal/customer-quotes-portal.service.ts
  // apps/api/src/modules/customer-lists/customer-lists.service.ts
  {
    path: '/industries/industrial-manufacturing',
    label: 'Industrial manufacturing',
    title: 'Industrial Ecommerce Platform & Dealer Portal Software',
    description:
      'Give industrial dealers one B2B portal to replenish MRO supplies, request project quotes, buy spare parts and download invoices from previous orders.',
    kicker: 'B2B ecommerce for manufacturers',
    headline: 'A dealer portal for',
    accent: 'spares and bids.',
    lead: 'An industrial dealer needs replacement parts today and a project price by Friday. Give them a self-service portal for the routine order and bring your rep into the larger sale.',
    art: 'factory',
    example: 'Eight bearing kits can ship now. Forty drive assemblies still need a bid.',
    steps: [
      [
        'Restock the branch',
        'The dealer opens past purchases, selects the kits and belts, then checks pack sizes and quantities before ordering. The warehouse can start on this order independently.',
      ],
      [
        'Quote the plant expansion',
        'The dealer starts a fresh cart with 40 assemblies and requests a quote. Your rep checks the specification, quantity breaks and delivery terms before sharing an offer.',
      ],
      [
        'Close the paperwork',
        'Once the plant awards the job, turn the accepted quote into a sales order. Purchasing can find the order in the portal and download the invoice when it is ready.',
      ],
    ],
    faqs: [
      [
        'How do dealers reorder maintenance, repair and operations (MRO) supplies?',
        'The buyer can select lines from a previous order or keep a shared buying list of frequently used parts. The cart shows the current price when the dealer orders again.',
      ],
      [
        'Can a distributor upload a parts list?',
        'Yes. Quick Order accepts a CSV or pasted rows. A buyer can check the matches and correct quantities before adding products to the cart.',
      ],
      [
        'Can a manufacturer offer quote requests alongside checkout?',
        'Yes. You can enable quote requests and direct orders in the portal. Buyers choose which action fits the purchase.',
      ],
      [
        'Where do dealer staff find previous invoices?',
        'They sign in to the portal and open invoices for their account. They can download a PDF to match against a purchase record.',
      ],
      [
        'How do we plan a dealer portal around SAP ECC?',
        'Growmax connected Schwing Stetter’s spare parts portal to SAP ECC so service engineers could quote in the field. For your rollout, use one dealer order to map material numbers, prices and stock with your SAP team.',
      ],
    ],
    related: ['/dealer-portal-software', '/solutions/spare-parts-ecommerce', '/sap-integration'],
  },
  // apps/sales-app/src/services/visit.service.ts
  // apps/sales-app/src/services/order.service.ts
  // apps/buyer-app/app/(profile)/lists/[id].tsx
  // apps/api/src/modules/globalization/services/line-pricing.service.ts
  {
    path: '/industries/food-beverage',
    label: 'Food & beverage',
    title: 'FMCG Order Booking App for Food & Beverage Distributors',
    description:
      'Let reps book FMCG orders during outlet visits and give retailers, cafés and hotels a B2B ordering app for the cases they need between visits.',
    kicker: 'FMCG order booking app',
    headline: 'Take orders',
    accent: 'between visits.',
    lead: 'Your rep books the regular drinks order at the outlet. When weekend bookings rise, the café manager can order extra cases in the Growmax customer app before the next sales visit.',
    art: 'phone',
    example: 'The rep visits on Tuesday. By Friday, the café needs 72 extra bottles for an event.',
    steps: [
      [
        'Book the regular order',
        'During the visit, the rep selects the café in the sales rep app and records each drink in the right pack size. The manager checks the case count on the spot.',
      ],
      [
        'Give the outlet a short list',
        'The manager saves the regular drinks on a buying list. On Friday, they open it in the customer app and adjust the basket to keep just the sparkling water.',
      ],
      [
        'Check the case price',
        'With 24 bottles per case, three cases cover the event. Growmax checks the applicable quantity break for this pack and order. The manager confirms the total at checkout.',
      ],
    ],
    faqs: [
      [
        'Can a food distributor serve retail and HoReCa buyers in the same ordering system?',
        'Yes. A shop can order during a rep visit while a hotel, restaurant or café places a top-up order online. Each customer can save its usual products and pack sizes for the next purchase.',
      ],
      [
        'Can reps take orders when reception drops?',
        'Reps can queue eligible orders offline. The sales rep app syncs them when the connection returns. Live delivery quotes require a connection.',
      ],
      [
        'Can a retailer reorder just one drink from a mixed order?',
        'Yes. In the portal, the retailer can select individual lines from a previous order, then review quantities and current prices in the cart.',
      ],
      [
        'Does a saved list automatically place a weekly order?',
        'No. The list provides a starting quantity. The retailer decides what to add and when to check out.',
      ],
      [
        'What happens to a price captured offline?',
        'Treat the offline total as an estimate. The sales rep app shows any change to price or discount after sync so the rep can review it with the outlet.',
      ],
    ],
    related: ['/sales-rep-app', '/customer-app', '/b2b-ecommerce'],
  },
  // apps/api/src/modules/customer-portal/customer-portal.resolve-lines.spec.ts
  // apps/customer-portal/components/quick-order/PastPurchasesTab.tsx
  // apps/customer-portal/components/orders/partial-reorder.ts
  // apps/customer-portal/components/quick-order/UploadTab.tsx
  // apps/customer-portal/components/cart/CartSummary.tsx
  {
    path: '/industries/automotive-aftermarket',
    label: 'Automotive aftermarket',
    title: 'Automotive B2B Ecommerce for Aftermarket Parts',
    description:
      'Let garages reorder spare parts by SKU, barcode or purchase history. Give the parts desk time to check unclear references before taking the order.',
    kicker: 'Automotive aftermarket sales',
    headline: 'Two filters to reorder.',
    accent: 'One code to check.',
    lead: 'A garage can buy familiar parts through your B2B portal while a counter rep checks the one reference that needs a second look. Growmax keeps prior purchases within reach of both teams.',
    art: 'shop',
    example: 'One digit is missing from the belt code. The workshop can still order its filters.',
    steps: [
      [
        'Find the last service order',
        'The garage selects the oil and cabin filters from a past order. It can change quantities without bringing every line from the old order back into the cart.',
      ],
      [
        'Look up the belt',
        'Ask the counter team to confirm the missing digit. Quick Order checks the full SKU or barcode against the active catalogue and returns the matching variant.',
      ],
      [
        'Confirm the application',
        'The workshop checks fitment against its own vehicle reference. It can add the verified belt now or place a separate order once the reference is clear.',
      ],
    ],
    faqs: [
      [
        'Can garages search using an OEM part number?',
        'Yes, when you use the manufacturer’s reference as the SKU for that variant. Quick Order checks the SKU and barcode that you record for each part.',
      ],
      [
        'Does a code match confirm vehicle fitment?',
        'A match identifies a catalogue part. The workshop checks its fitment guide for vehicle compatibility before ordering.',
      ],
      [
        'What happens to a discontinued part on a repeat order?',
        'The portal checks the selected line against the current catalogue. If it cannot resolve the item, the garage can ask the parts desk for a replacement.',
      ],
      [
        'How can a garage submit a mixed parts order?',
        'Paste rows into Quick Order or upload a CSV with part codes and quantities. Check the matches, correct unresolved codes and add the confirmed lines to the cart.',
      ],
      [
        'Will a repeat order use last month’s parts prices?',
        'The cart checks current prices when the garage adds the parts again. If the buyer needs a firm offer first, enable quote requests in the dealer portal.',
      ],
    ],
    related: ['/solutions/spare-parts-ecommerce', '/dealer-portal-software', '/customer-app'],
  },
  // apps/api/src/modules/catalog-copilot/tools/orders.pack.ts
  // apps/api/src/modules/inventory/inventory.service.ts
  // apps/api/src/modules/catalog-copilot/tools/inventory.pack.ts
  // apps/api/src/modules/orders/orders.credit-limit.spec.ts
  // apps/customer-portal/components/orders/partial-reorder.ts
  // apps/api/src/modules/orders/purchase-order-source.ts
  {
    path: '/industries/plumbing-hvac',
    label: 'Plumbing & HVAC',
    title: 'Plumbing & HVAC Ecommerce for Trade Distributors',
    description:
      'Check which branch can supply an urgent HVAC order. See available and reserved stock, review transfers and help contractors buy on trade terms.',
    kicker: 'Plumbing and HVAC distributors',
    headline: 'Which branch has',
    accent: 'all four filters?',
    lead: 'When an installer calls from a job, the trade counter can ask Minori to check stock across warehouses. Give the contractor a pickup plan that covers every item on the list.',
    art: 'lift',
    example: 'Six cartridges are on the shelf. Five already belong to other orders.',
    steps: [
      [
        'Check the part number',
        'Confirm the cartridge model with the installer. Ask Minori for available stock by warehouse for the cartridges, brackets and housing.',
      ],
      [
        'Find a single collection point',
        'With only one cartridge free nearby, check whether another branch can supply all four plus the accessories. Confirm the collection point with the contractor.',
      ],
      [
        'Move stock when needed',
        'If the buyer can wait and transfers are enabled, ask Minori to prepare a stock transfer for review. Confirm the arrival with the receiving branch before promising collection.',
      ],
    ],
    faqs: [
      [
        'Can Minori check warehouse stock without moving goods?',
        'Yes. A stock lookup only reads inventory. Moving stock requires a separate transfer and the appropriate permissions.',
      ],
      [
        'Does on-hand stock include reserved parts?',
        'Yes. Check the available figure when deciding what you can supply. The on-hand count can include units reserved for other orders.',
      ],
      [
        'Can trade customers buy on credit?',
        'You can set credit terms and limits. With credit checks enabled, Growmax checks the applicable limit when confirming an order on terms.',
      ],
      [
        'Can a contractor reorder parts for a planned maintenance visit?',
        'Yes. Select the relevant parts from an earlier order in the portal, adjust the quantities and check the current basket before placing the order.',
      ],
      [
        'How can the counter handle a shortfall at every branch?',
        'Review incoming purchases and the outstanding sales order lines. If the parts are still short, the purchasing team can prepare a supplier order for what is missing.',
      ],
    ],
    related: ['/inventory-management', '/purchase-order-management', '/sales-rep-app'],
  },
  // apps/api/src/modules/product-variants/product-variants.service.ts
  // apps/api/src/modules/customer-cart/customer-cart.service.ts
  // apps/api/src/modules/globalization/services/line-pricing.service.ts
  // apps/customer-portal/lib/quick-order/csv-parser.ts
  // apps/api/src/modules/customer-lists/customer-lists.service.ts
  {
    path: '/industries/industrial-fasteners',
    label: 'Industrial fasteners',
    title: 'Fastener Distributor Software for B2B Ecommerce',
    description:
      'Sell fasteners by piece, box or case. Match industrial part numbers, display pack sizes, apply quantity breaks and check order multiples in the cart.',
    kicker: 'Industrial fastener distribution',
    headline: 'A box of fifty.',
    accent: 'Or fifty boxes?',
    lead: 'One missing unit can turn a 50-piece request into a 2,500-piece order. Growmax gives buyers a way to specify the bolt, finish and pack on each line of a bulk order.',
    art: 'goods',
    example: 'A fabrication shop orders 200 bolts. Three different lines determine the price.',
    steps: [
      [
        'Identify each variant',
        'Give the short zinc bolt, long zinc bolt and long plain bolt distinct SKUs. Include diameter, length and finish so buyers can check the differences at a glance.',
      ],
      [
        'Import the buying list',
        'The buyer adds the item code, quantity and selling unit to each CSV row. In Quick Order they can review the unit on each match before adding it to the cart.',
      ],
      [
        'Apply the right break',
        'Configure the minimums, order multiples and quantity tiers for the packs you sell. The cart checks the order against the rules for the chosen item and unit.',
      ],
    ],
    faqs: [
      [
        'Can we offer piece and box quantities for the same bolt?',
        'Yes. Configure the selling units and their conversion factors. A buyer can then select the pack you offer for that item.',
      ],
      [
        'Can a box have its own volume breaks?',
        'Yes. You can set quantity tiers for a particular selling unit. That lets a box order follow its own quantity breaks.',
      ],
      [
        'What happens if a spreadsheet repeats a fastener?',
        'When you paste or upload a list in Quick Order, Growmax combines quantities for the same code and unit. Two lines with different units stay separate for review.',
      ],
      [
        'How do we handle repeat orders from a plant stores team?',
        'Save the usual bolts, washers and nuts in a shared buying list for the plant. The next buyer can adjust the quantities for the latest bin count and review current pricing.',
      ],
      [
        'How do we set minimum order quantities for boxes?',
        'Set the minimum for the pack you offer. If buyers need to order in full cases of ten boxes, use an order multiple of ten and verify the quantity break with a test cart.',
      ],
    ],
    related: ['/b2b-ecommerce', '/inventory-management', '/ai-quoting'],
  },
  // apps/api/src/modules/customer-lists/customer-lists.service.ts
  // apps/customer-portal/components/lists/CreateListFromCartCard.tsx
  // apps/customer-portal/components/checkout/CheckoutAddressList.tsx
  // apps/customer-portal/components/orders/BranchOrderFilter.tsx
  // apps/buyer-app/app/(profile)/lists/[id].tsx
  // apps/buyer-app/src/screens/lists/SavedOrderReview.tsx
  // apps/customer-portal/components/cart/CartSummary.tsx
  {
    path: '/industries/janitorial-sanitation',
    label: 'Janitorial & sanitation',
    title: 'B2B Ecommerce for Janitorial Supply Distributors',
    description:
      'Give cleaning contractors a shared JanSan ordering portal. Keep separate buying lists for each facility, reorder supplies and confirm the delivery address.',
    kicker: 'Janitorial and sanitation supplies',
    headline: 'Every facility has',
    accent: 'its own list.',
    lead: 'One cleaning contractor can buy for a dozen buildings. With a named buying list for each site in Growmax, a relief supervisor can check the right refill and order what’s running low.',
    art: 'shop',
    example: 'The office uses roll towels. The school needs folded refills. One supervisor covers both.',
    steps: [
      [
        'Start with the right dispenser',
        'Build a cart of school supplies and save it as a shared list. Give the office tower its own list with the roll towels. Include common items such as liners on both lists.',
      ],
      [
        'Order from the stockroom',
        'A colleague opens the school list in the customer app, checks the shelf count and adjusts the basket. They can leave out anything the school still has in stock.',
      ],
      [
        'Confirm the drop point',
        'Select the school address at checkout. When the office also needs supplies, place a separate order so the two deliveries are easy to identify.',
      ],
    ],
    faqs: [
      [
        'Does each facility need a separate customer account?',
        'One account can have multiple saved delivery addresses. Use a clearly named buying list for each building and confirm the address when ordering.',
      ],
      [
        'Are buying lists private to the person who saved them?',
        'Buying lists are shared within the customer account. A facility name helps colleagues recognise which list to use.',
      ],
      [
        'Will a list automatically replenish supplies?',
        'The buyer controls each reorder. A list saves the usual products and quantities, and Growmax calculates current prices when the buyer opens it.',
      ],
      [
        'Can a contractor save a list from an existing basket?',
        'Yes. A buyer with permission can save the basket as a buying list in the portal. Name it after the facility so the next supervisor can find it.',
      ],
      [
        'Do cleaning contractors need to call for current prices?',
        'The cart shows current prices for the products they select. When quote requests are enabled, buyers can send a larger facility order to the sales desk for a formal offer.',
      ],
    ],
    related: ['/customer-app', '/b2b-ecommerce', '/order-management'],
  },
  // apps/api/src/modules/product-variants/product-variants.service.ts
  // apps/api/src/modules/globalization/services/line-pricing.service.ts
  // apps/api/src/modules/inventory/dto/create-stock-movement.input.ts
  // apps/api/src/modules/inventory/inventory.service.ts
  // apps/api/src/modules/quotes/dto/create-quote.input.ts
  // apps/customer-portal/components/orders/partial-reorder.ts
  // apps/api/src/modules/customer-portal/customer-portal.service.ts
  {
    path: '/industries/chemical-distributors',
    label: 'Chemical distribution',
    title: 'Chemical Distributor Software for B2B Ordering',
    description:
      'Organise chemical orders by product grade, pack and site. Quote drums separately, check warehouse availability and record batch numbers on stock movements.',
    kicker: 'Chemical distribution ecommerce',
    headline: 'Quote by grade',
    accent: 'and container.',
    lead: 'When a buyer changes container size, the price and available stock can change too. Give your team a clear record of the grade, pack and quantity on each chemical order.',
    art: 'lift',
    example: 'One laundry reorders five-litre cans. The other wants a price for two drums.',
    steps: [
      [
        'Separate the packs',
        'Set up a distinct variant for each grade and container you stock separately. Site A can repeat its cans from a previous order while Site B asks for drum pricing.',
      ],
      [
        'Quote the drums',
        'Check the drum variant at the supplying warehouse, review the applicable quantity price and include freight for the second site. Keep that offer separate from Site A’s order.',
      ],
      [
        'Record the batch',
        'When recording a stock movement in Growmax, include the batch number where applicable. The warehouse can distinguish separate batches of the same stocked item.',
      ],
    ],
    faqs: [
      [
        'Can I distinguish two grades with the same trade name?',
        'Yes. Give each stocked grade a separate SKU and use the variant attributes to describe the difference.',
      ],
      [
        'How should I model a case of identical containers?',
        'If you draw from the same stock, set up a case as a selling unit with the correct conversion factor. Use a separate variant when you hold separate stock.',
      ],
      [
        'Can we quote a one-off bulk purchase?',
        'Yes. Create a quote for the agreed grade, container, quantity and delivery address. Include an expiry date so the buyer knows how long the offer is valid.',
      ],
      [
        'Can a buyer see which containers are available?',
        'Where the distributor enables inventory display in the portal, buyers can check stock for the listed variants. The desk can also check the requested pack across warehouses.',
      ],
      [
        'Does an order confirm that a shipment meets handling requirements?',
        'No. Growmax records commercial and inventory details. Keep safety data sheet checks, shipping restrictions and release decisions with your qualified team.',
      ],
    ],
    related: ['/inventory-management', '/order-management', '/ai-quoting'],
  },
  // apps/api/src/modules/product-variants/product-variants.service.ts
  // apps/api/src/modules/quotes/dto/create-quote.input.ts
  // apps/api/src/modules/globalization/services/line-pricing.service.ts
  // apps/customer-portal/components/orders/partial-reorder.ts
  // apps/api/src/modules/customer-lists/customer-lists.service.ts
  // apps/customer-portal/components/checkout/CheckoutAddressList.tsx
  {
    path: '/industries/packaging-distributors',
    label: 'Packaging',
    title: 'Packaging Ordering Portal & Custom Packaging Quotes',
    description:
      'Help buyers compare custom print runs and reorder standard packaging. Keep carton revisions, quantity breaks and quote references clear on every order.',
    kicker: 'B2B ecommerce for packaging distributors',
    headline: 'One new design.',
    accent: 'Two run sizes.',
    lead: 'A brand needs prices for a seasonal carton while its standard packaging is running low. Growmax lets the buyer reorder the regular print and ask your team for a separate quote.',
    art: 'goods',
    example: 'A coffee roaster wants a price for 2,000 holiday cartons and another for 5,000.',
    steps: [
      [
        'Confirm the artwork revision',
        'Give the H4 holiday carton a distinct SKU from the regular R2 carton. Record the approved revision in the variant details, even when the dimensions are identical.',
      ],
      [
        'Price each run separately',
        'Prepare two quotes with different references. Check the quantity break for each run and include any setup costs agreed with production before sharing the options.',
      ],
      [
        'Keep regular orders moving',
        'The buyer reopens a previous order, selects the regular cartons and changes the quantity to 500. They can check out while the brand team decides on the holiday run.',
      ],
    ],
    faqs: [
      [
        'Can Growmax price different run sizes?',
        'Yes. Set quantity breaks for a catalogue item and review the resulting prices. A custom print estimate still starts with your production team’s costs.',
      ],
      [
        'Does the quote approve artwork?',
        'Keep artwork review in your proofing process. Use the approved revision code in Growmax so the buyer and sales desk can identify what the price covers.',
      ],
      [
        'Can a buyer reorder labels without buying more cartons?',
        'Yes. The portal lets buyers select specific lines from a past order and review them in the cart at current prices.',
      ],
      [
        'How do we distinguish the current print from a previous revision?',
        'Give each approved revision a separate code and a clear description. Check which revisions your team still offers, then ask the buyer to verify the code on the new quote.',
      ],
      [
        'Can several packing sites use the same customer account?',
        'Yes. Keep a named buying list for each site and select the correct address at checkout. Place separate orders when cartons need to go to different plants.',
      ],
    ],
    related: ['/ai-quoting', '/b2b-ecommerce', '/customer-app'],
  },
  // apps/api/src/modules/catalog-copilot/tools/documents.pack.ts
  // apps/api/src/modules/catalog-copilot/tools/quotes.pack.ts
  // apps/customer-portal/components/quick-order/PastPurchasesTab.tsx
  // apps/api/src/modules/customer-quotes-portal/customer-quotes-portal.service.ts
  // apps/customer-portal/components/cart/CartSummary.tsx
  {
    path: '/industries/pump-valve',
    label: 'Pumps & valves',
    title: 'Pump & Valve Spare Parts Catalogue and B2B Quotes',
    description:
      'Give service dealers an OEM parts catalogue and quote workflow. Look up a previous kit, confirm the pump reference and price the spares for a shutdown.',
    kicker: 'Pump and valve distribution',
    headline: 'Price the spares',
    accent: 'before shutdown.',
    lead: 'A service buyer knows the plant and the last maintenance date. Use the dealer portal to find the previous kit, then give your technical sales desk the details it needs to quote the new job.',
    art: 'doc',
    example: 'A single letter on the model plate sends the parts desk back to the OEM catalogue.',
    steps: [
      [
        'Look up the earlier sale',
        'The buyer opens past purchases to find the P40 kit. A service engineer checks the third model against the manufacturer’s parts reference before confirming P40B.',
      ],
      [
        'Prepare the spares quote',
        'Give Minori the plant account and the confirmed parts list. Compare both kit references and the three valve packs against the proposed quote, then review stock and pricing.',
      ],
      [
        'Give purchasing a clear next step',
        'The buyer can review the offer and enter a PO number when accepting it in the portal. The sales team can then convert the accepted quote into an order.',
      ],
    ],
    faqs: [
      [
        'Can a service dealer order spare parts without the original pump order?',
        'Yes. A dealer with the confirmed spare part code can use Quick Order to find the current catalogue item.',
      ],
      [
        'Can Minori select the correct seal for a pump model?',
        'Have your technical team verify compatibility first. Give Minori the confirmed catalogue codes and quantities to prepare the commercial quote.',
      ],
      [
        'Does accepting a quote immediately place the order?',
        'No. Acceptance records the buyer’s decision. Placing the order or converting the quote is a separate action.',
      ],
      [
        'Can I use the same portal for new equipment and after-sales parts?',
        'Yes. List standard equipment and spare parts with separate codes. Let buyers request a quote when an engineer needs to confirm the specification before a sale.',
      ],
      [
        'What should a pump manufacturer check before connecting SAP ERP?',
        'Take one service order and map the SAP material numbers, units, stock locations and customer references. Agree where pricing and order confirmation happen with the implementation team.',
      ],
    ],
    related: ['/solutions/spare-parts-ecommerce', '/ai-quoting', '/sap-integration'],
  },
  // apps/api/src/modules/product-variants/product-variants.service.ts
  // apps/api/src/modules/customer-lists/customer-lists.service.ts
  // apps/api/src/modules/customer-approvals/customer-approvals.service.ts
  // apps/customer-portal/graphql/documents/approvals.graphql
  {
    path: '/industries/safety-ppe',
    label: 'Safety & PPE',
    title: 'B2B Ordering Portal for Safety Equipment & PPE',
    description:
      'Let supervisors order PPE by size and pack. Check stock for each variant and route wholesale requests to a purchasing manager for review.',
    kicker: 'Safety equipment wholesale',
    headline: 'Order PPE',
    accent: 'by size and pack.',
    lead: 'Give each crew a list of the sizes and packs it needs. When the team grows, a supervisor can update quantities in the cart and submit the order for purchasing approval.',
    art: 'phone',
    example: 'The night shift starts on Monday. Purchasing needs the box count for each size.',
    steps: [
      [
        'Make the pack visible',
        'List each glove size under its own SKU and define the number of pairs in a box. A buyer can check exactly what a quantity of one represents.',
      ],
      [
        'Adjust the regular order',
        'Start with the crew’s shared buying list. In the cart, increase medium to four boxes and large to six. Leave the extra-large quantity at one box.',
      ],
      [
        'Give purchasing the decision',
        'Where buyer approvals are enabled and a rule applies, checkout waits for review. The designated manager can approve the request or decline it with a reason.',
      ],
    ],
    faqs: [
      [
        'Can we track available stock by glove size?',
        'Yes. With inventory tracking enabled for each size variant, your team can check available quantities by warehouse.',
      ],
      [
        'Can a supervisor approve their own request?',
        'No. Where buyer approvals apply, a different authorised approver must review the request.',
      ],
      [
        'Can multiple supervisors use the same PPE list?',
        'Yes. People on the same buying account can refer to a shared list. Save separate lists for different crews where the products or size mix vary.',
      ],
      [
        'How do purchasing teams check quantities when pack sizes change?',
        'Check the selling unit on the current item before submitting the order. For 48 pairs, order four boxes of 12 or eight boxes of six.',
      ],
      [
        'Does purchasing approval certify the product for a job?',
        'No. The buyer’s safety team determines suitability and verifies certifications. Purchasing approval covers the order request.',
      ],
    ],
    related: ['/customer-app', '/dealer-portal-software', '/inventory-management'],
  },
]
