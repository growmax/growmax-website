// Fictional buyer requests for the industry order pad. Each row reads as
// [product, quantity requested, detail for the sales desk to check].
type Trade = {
  request: string
  buyer: string
  items: [string, string, string][]
  check: string
  decision: string
  terms: string[]
}

export const trade: Record<string, Trade> = {
  '/industries/electrical-distributors': {
    request: 'Can you quote the school job today? We’ll collect the breakers and boxes together.',
    buyer: 'Estimator · Electrical contractor',
    items: [
      ['Twin & earth cable · 2.5 mm²', '4 reels', 'Length missing'],
      ['Circuit breaker · 32 A', '16 units', 'Type B'],
      ['Junction box · IP66', '12 units', '100 × 100 mm'],
    ],
    check: 'Can the desk price a reel without knowing its length?',
    decision:
      'Four 50 m reels give the contractor 200 m. Four 100 m reels give them 400 m. Confirm the length, select the matching variant and review Minori’s draft before sending it.',
    terms: ['Electrical wholesale', 'Contractor quotes', 'Bill of quantities', 'Branch stock'],
  },
  '/industries/building-materials': {
    request: 'Both sites need the same board. Can you give me a delivered price for each job?',
    buyer: 'Project buyer · Building contractor',
    items: [
      ['Wallboard · 12.5 mm', '80 sheets', 'Hotel · H17'],
      ['Wallboard · 12.5 mm', '40 sheets', 'School · S04'],
      ['Joint tape · 90 m', '6 rolls', 'School only'],
    ],
    check: 'Should the two wallboard lines go on one quote?',
    decision:
      'Prepare H17 for 80 sheets and S04 for 40 sheets plus the six rolls. Set the destination, freight and validity on each quote. The buyer can then accept one site’s price while the other job waits for funding.',
    terms: ['Construction materials', 'Builders’ merchants', 'Job site delivery', 'Project quotes'],
  },
  '/industries/industrial-manufacturing': {
    request: 'Ship our usual spares this week. We also need a separate bid for the new line.',
    buyer: 'Purchasing manager · Industrial dealer',
    items: [
      ['Bearing kit · BK12', '8 kits', 'Stock order'],
      ['Drive belt · DB40', '12 units', 'Stock order'],
      ['Drive assembly · DA7', '40 units', 'Project bid'],
    ],
    check: 'How can the dealer order spares while the project is still open?',
    decision:
      'Check out the kits and belts from past purchases. Start a second cart with the 40 assemblies and request a quote. The rep can work on the bid while the warehouse sees the stock order.',
    terms: ['Industrial MRO', 'Dealer portal', 'Spare parts', 'SAP ECC'],
  },
  '/industries/food-beverage': {
    request: 'Saturday’s fully booked. Can we add three cases of sparkling water before the next visit?',
    buyer: 'Outlet manager · Café group',
    items: [
      ['Sparkling water · 24 × 330 ml', '3 cases', 'Weekend top-up'],
      ['Still water · 12 × 750 ml', '2 cases', 'Already ordered'],
      ['Cold brew · 12 × 250 ml', '1 case', 'Already ordered'],
    ],
    check: 'How does the café avoid repeating Tuesday’s entire order?',
    decision:
      'Open Tuesday’s order in the portal and select only the sparkling water. Set the cart to three cases, check the current price for 72 bottles and confirm delivery with the distributor.',
    terms: ['FMCG order booking', 'HoReCa', 'Retailer ordering app', 'Route sales'],
  },
  '/industries/automotive-aftermarket': {
    request: 'Please repeat the two filters. The last digit on this belt label has worn off.',
    buyer: 'Parts buyer · Independent garage',
    items: [
      ['Oil filter · OF218', '6 units', 'Last order'],
      ['Cabin filter · CF74', '4 units', 'Last order'],
      ['Drive belt · DB41…', '1 unit', 'Partial code'],
    ],
    check: 'What can the workshop reorder while the belt code is unclear?',
    decision:
      'Select both filter lines from the last order and check the current variants. Keep the belt out of the cart until the parts desk confirms the full code and the workshop verifies fitment.',
    terms: ['Auto parts', 'Garage orders', 'Aftermarket sales', 'OEM part numbers'],
  },
  '/industries/plumbing-hvac': {
    request: 'My installer is leaving in twenty minutes. Which counter has all four filters for pickup?',
    buyer: 'Service coordinator · HVAC contractor',
    items: [
      ['Filter cartridge · FC20', '4 units', '1 available here'],
      ['Mounting bracket · MB2', '2 units', '6 available here'],
      ['Filter housing · FH20', '1 unit', '3 available here'],
    ],
    check: 'The branch has six cartridges on hand. Can it promise four?',
    decision:
      'Five cartridges are already reserved. Ask Minori to check all three items at nearby warehouses. If one location has the full list, confirm pickup there before the installer leaves.',
    terms: ['Plumbing supplies', 'HVAC parts', 'Trade counter', 'Warehouse transfers'],
  },
  '/industries/industrial-fasteners': {
    request: 'The shop needs the short bolts by the piece and the longer ones in boxes.',
    buyer: 'Stores lead · Fabrication shop',
    items: [
      ['M8 × 25 mm · zinc', '50 pieces', 'Sold individually'],
      ['M8 × 40 mm · zinc', '2 boxes', '50 per box'],
      ['M8 × 40 mm · plain', '1 box', '50 per box'],
    ],
    check: 'Do all 200 bolts qualify for the same quantity break?',
    decision:
      'Check the three lines separately. The short bolts use the piece price. The longer bolts have two different finishes, so check the box tiers for each SKU before quoting.',
    terms: ['Fastener distribution', 'Pack sizes', 'Order multiples', 'Volume pricing'],
  },
  '/industries/janitorial-sanitation': {
    request: 'I’m covering the school this week. Which towel refill goes in their dispensers?',
    buyer: 'Area supervisor · Contract cleaning',
    items: [
      ['Bin liners · 60 L', '3 cartons', 'Both sites'],
      ['Folded towels · Z fold', '5 cases', 'School'],
      ['Roll towels · 150 m', '2 cases', 'Office only'],
    ],
    check: 'How can a relief supervisor avoid ordering the office refill?',
    decision:
      'Open the shared school list and check the folded towels and liners against the stockroom count. Leave the roll towels on the office list and select the school delivery address at checkout.',
    terms: ['JanSan', 'Cleaning supplies', 'Facility orders', 'Shared buying lists'],
  },
  '/industries/chemical-distributors': {
    request: 'Our second laundry wants a drum price. Please keep the usual cans on the first site’s order.',
    buyer: 'Operations buyer · Commercial laundry',
    items: [
      ['Detergent · 5 L', '4 cans', 'Site A reorder'],
      ['Detergent · 200 L', '2 drums', 'Site B quote'],
      ['Fabric conditioner · 5 L', '6 cans', 'Site A reorder'],
    ],
    check: 'Can the desk use the can price to quote the two drums?',
    decision:
      'Look up the stocked drum variant, check its warehouse availability and quote the two drums for Site B. The four cans stay on Site A’s order at the price for that pack.',
    terms: ['Chemical distribution', 'Container sizes', 'Batch numbers', 'Industrial buyers'],
  },
  '/industries/packaging-distributors': {
    request: 'Can I compare two holiday print runs and still get our regular cartons next week?',
    buyer: 'Brand manager · Coffee roaster',
    items: [
      ['Regular carton · R2', '500 units', 'Repeat order'],
      ['Holiday carton · H4', '2,000 units', 'Option A'],
      ['Holiday carton · H4', '5,000 units', 'Option B'],
    ],
    check: 'Why would combining the holiday lines give the buyer the wrong price?',
    decision:
      'The buyer wants two alternatives. Price 2,000 and 5,000 units on separate quotes so each uses its own quantity break. Reorder the 500 regular cartons from the previous order.',
    terms: ['Custom packaging', 'Print runs', 'Carton quotes', 'Repeat orders'],
  },
  '/industries/pump-valve': {
    request: 'Two pumps match last year’s service. Can you check the third kit before pricing the shutdown?',
    buyer: 'Maintenance planner · Process plant',
    items: [
      ['Pump seal kit · P40', '2 kits', 'Previous purchase'],
      ['Pump seal kit · P40B', '1 kit', 'Confirm suffix'],
      ['Valve service pack · V6', '3 packs', 'Confirmed code'],
    ],
    check: 'Should the service desk quote three identical kits?',
    decision:
      'Retrieve the earlier P40 line for two pumps. Ask the service engineer to verify the P40B kit. Once the parts list is complete, Minori can prepare the spares quote for all three pumps and the valves.',
    terms: ['Pump spares', 'Valve service', 'OEM parts catalogue', 'Maintenance orders'],
  },
  '/industries/safety-ppe': {
    request:
      'The night shift starts Monday. Can I increase the medium and large boxes for purchasing to review?',
    buyer: 'Shift supervisor · Distribution centre',
    items: [
      ['Work gloves · Medium', '4 boxes', 'Previously 2'],
      ['Work gloves · Large', '6 boxes', 'Previously 3'],
      ['Work gloves · XL', '1 box', 'No change'],
    ],
    check: 'Is purchasing reviewing eleven pairs or eleven boxes?',
    decision:
      'At 12 pairs per box, the request covers 132 pairs across three sizes. Check the pack and stock for each size. If the order meets an approval rule, the designated buyer reviews it before it goes ahead.',
    terms: ['Safety equipment', 'PPE wholesale', 'Size variants', 'Buyer approvals'],
  },
}
