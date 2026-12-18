import { plans } from './pricing'

// Keep each evaluation with its source. The status of a vendor feature belongs to the
// linked vendor, while each walkthrough below is a test a buyer can ask both teams to run.
type Focus = 'AI sales' | 'Field sales' | 'B2B commerce' | 'ERP & operations'
type VendorTest = {
  focus: Focus
  strength: string
  growmax: string
  steps: [string, string, string]
}
type Comparison = VendorTest & {
  exercise: [string, string]
  budget: [plan: 'Solo' | 'Commerce' | 'Growth' | 'Scale', scope: string]
  slug: string
  label: string
  title: string
  description: string
  topic: string
  need: string
  question: string
  test: string
  source: string
  first: string
  second: string
}
const comparisons: Comparison[] = [
  {
    slug: 'rama',
    exercise: [
      'How much extra hose would a full pack add?',
      'If hose comes in 20 m coils, a 30 m enquiry takes two whole coils and leaves 10 m extra. Ask the buyer whether they can accept that quantity or need a cut length. Confirm the thread on both couplings separately before agreeing a total.',
    ],
    budget: [
      'Solo',
      'For one estimator, compare the cost of file reading and quote drafting at your weekly RFQ volume. Include the time a specialist spends checking uncertain matches.',
    ],
    label: 'Rama',
    focus: 'AI sales',
    title: 'Rama alternatives for AI quoting in distribution',
    description:
      'Compare Rama and Growmax for industrial RFQs. Try a missing dimension, a changed pack size and a repeat order from the approved quote.',
    topic: 'AI quoting for industrial distributors',
    need: 'A buyer asks for 30 metres of hose and two couplings. Their drawing gives the hose diameter but leaves out the coupling thread.',
    question: 'Can the rep keep the good lines moving while a specification is missing?',
    test: 'Give each team the enquiry and the product sheet. Ask the rep to show which match needs a technical decision, then provide the missing thread and check the finished quote.',
    strength:
      'Rama presents a quoting agent that follows industrial RFQs from the inbox and highlights details that require a seller’s judgement.',
    growmax:
      'Minori proposes catalogue matches from the uploaded request. A rep checks the uncertain coupling before saving a priced draft. Include the buyer’s next order in the trial to see how the relationship continues after the quote.',
    steps: [
      'Identify the hose and flag the missing thread.',
      'Confirm the exact coupling and review the quote total.',
      'Trace the accepted lines into an order and ask the buyer to repeat it.',
    ],
    source: 'https://www.tryrama.com/',
    first: '/ai-quoting',
    second: '/customer-app',
  },
  {
    slug: 'workist',
    exercise: [
      'How do we spot a duplicate sales order after a PO revision?',
      'Compare the buyer, PO number, line quantities and revision date across all three messages. A delivery update should leave one order for the accepted quantity. Check who can amend the destination and where an ERP rejection would be handled.',
    ],
    budget: [
      'Scale',
      'If the project needs the Growmax API, include integration work, exception handling and the cost of reprocessing a failed document.',
    ],
    label: 'Workist',
    focus: 'AI sales',
    title: 'Workist alternatives for B2B order entry and quoting',
    description:
      'Compare Workist and Growmax on an emailed enquiry, a revised customer PO and the handoff from sales to order fulfilment.',
    topic: 'Order entry automation and sales handoff',
    need: 'Three messages arrive about the same purchase. The first asks for a price, the second accepts the quote and the third changes delivery instructions.',
    question: 'Can operations identify the one order the customer actually placed?',
    test: 'Bring the three documents in the order they arrived. Ask where each is reviewed, how the order keeps its buyer reference and who can change a confirmed destination.',
    strength:
      'Workist describes AI agents for sales enquiries, quotations and order entry into ERP systems across several intake channels.',
    growmax:
      'A rep can use Minori to turn the enquiry file into a proposed quote. The team can check the commercial details and follow the resulting order in Growmax. Confirm the ERP handoff separately for your installation.',
    steps: [
      'Start with the enquiry and proposed items.',
      'Confirm the PO against the correct quote revision.',
      'Check the requested delivery change without creating a duplicate order.',
    ],
    source: 'https://www.workist.com/en/',
    first: '/quote-management',
    second: '/order-management',
  },
  {
    slug: 'canals',
    exercise: [
      'What could delay the last 20 lengths of conduit?',
      'A van that leaves the second branch after the site closes cannot cover Tuesday’s gap. Check whether 20 lengths are available after reservations and whether they form complete bundles. Agree a split delivery with the contractor if the transfer misses the cutoff.',
    ],
    budget: [
      'Growth',
      'Include both warehouses and an inter-branch transfer. Ask how the quote changes if the branch count increases.',
    ],
    label: 'Canals',
    focus: 'AI sales',
    title: 'Canals alternatives for construction supply orders',
    description:
      'Compare Canals and Growmax on a contractor materials list, a shortage at the local branch and a partial delivery to a job site.',
    topic: 'Construction materials and branch supply',
    need: 'A contractor wants 60 lengths of conduit at a job site on Tuesday. The local branch holds 40, and another branch has the balance.',
    question: 'How much can the seller promise for Tuesday?',
    test: 'Ask both teams to price the material list. Include a transfer deadline and an item sold only in bundles. Check how a seller explains any shortfall before committing the order.',
    strength:
      'Canals focuses on automating interactions among distributors, manufacturers and contractors in construction and industrial supply.',
    growmax:
      'A rep can review the material list with Minori and check branch stock in Growmax. The operations team can trace a transfer and a partial shipment against the quantities still due.',
    steps: [
      'Review the bundle quantity and the requested delivery site.',
      'Compare free stock at each branch with the transfer deadline.',
      'Record what shipped and identify the remaining quantity.',
    ],
    source: 'https://www.canals.ai/',
    first: '/industries/building-materials',
    second: '/inventory-management',
  },
  {
    slug: 'conexiom',
    exercise: [
      'How large is a case-versus-piece error?',
      'At 12 pieces per case, 18 cases mean 216 pieces. That is 198 more than the quoted quantity. Ask the buyer to confirm the unit and approve the revised price before releasing stock. Match the remittance to the invoice for the goods supplied.',
    ],
    budget: [
      'Commerce',
      'For a sales desk working with finance, compare the cost of reviewing mismatches and tracking short payments as well as the cost of entering POs.',
    ],
    label: 'Conexiom',
    focus: 'ERP & operations',
    title: 'Conexiom alternatives for distributor sales orders',
    description:
      'Compare Conexiom and Growmax using a mismatched purchase order, a partial shipment and a short payment on the resulting invoice.',
    topic: 'Order validation and invoice reconciliation',
    need: 'A customer sends a PO for 18 cases against a quote for 18 pieces. The buyer later pays only for the first shipment.',
    question: 'Where can the team catch the unit mismatch and reconcile the balance?',
    test: 'Ask for the point at which a person can correct the unit. Once the buyer agrees, ship only part of the order and compare the invoice and payment records.',
    strength:
      'Conexiom concentrates on sales order validation and automation of document-heavy order and invoice workflows.',
    growmax:
      'Growmax connects the reviewed quote to the sales order and keeps the delivery, invoice and payment in view. A collections rep can check the remaining balance before contacting the buyer.',
    steps: [
      'Compare the unit on the PO with the quote.',
      'Confirm the corrected quantity and record a partial shipment.',
      'Allocate the receipt and identify the amount still open.',
    ],
    source: 'https://conexiom.com/',
    first: '/order-management',
    second: '/invoicing-and-collections',
  },
  {
    slug: 'wizcommerce',
    exercise: [
      'What should the balance show after the first shipment?',
      'Suppose the agreed price is $100 per reel before tax. A single invoice for all 20 reels totals $2,000. A payment of $1,200 leaves $800 due. Separately, the warehouse still owes eight reels. Verify both figures even if the current catalogue rate has changed.',
    ],
    budget: [
      'Commerce',
      'For a team of reps and finance staff, count everyone who needs access. Include AI file reading, quote preparation and any accounting connection.',
    ],
    label: 'WizCommerce',
    focus: 'AI sales',
    title: 'WizCommerce alternatives for distributors',
    description:
      'Compare WizCommerce and Growmax for industrial sales. Test an enquiry spreadsheet, a changed price, two shipments and a payment against the invoice.',
    topic: 'Industrial quotes and collections',
    need: 'A contractor asks for 20 reels of cable. You can ship 12 now. The catalogue price changes before the second delivery, and accounts receives one payment for the job.',
    question: 'Can you trace the price you promised all the way to the unpaid balance?',
    test: 'Bring the original enquiry, a price change and a sample remittance. Ask the rep, warehouse lead and credit controller to find the same sale independently. Compare the numbers each person sees.',
    strength:
      'WizCommerce reads orders from spreadsheets and PDFs, helps reps prepare quotes and offers payment tools through WizPay.',
    growmax:
      'Minori helps prepare the quote. Growmax carries the agreed prices into the order, tracks the remaining reels and applies collections to the invoice.',
    steps: [
      'Check the cable specification and quote all 20 reels.',
      'Change the catalogue price, convert the accepted quote and ship 12.',
      'Ship the other eight, invoice the order and apply a partial payment.',
    ],
    source: 'https://wizcommerce.com/',
    first: '/ai-quoting',
    second: '/order-management',
  },
  {
    slug: 'proton-ai',
    exercise: [
      'How do we tell a missed reorder from an unfinished delivery?',
      'Check the usual interval against the last delivery and open lines. A buyer who normally takes 12 cases but has received only seven may be waiting for five. Have the rep resolve those five before offering another full shipment.',
    ],
    budget: [
      'Commerce',
      'Include rep access, dealer ordering and the number of accounts reviewed for missed purchases. Request a separate estimate for each ERP connection.',
    ],
    label: 'Proton AI',
    focus: 'AI sales',
    title: 'Proton AI alternatives for distributors',
    description:
      'Compare Proton Pronto and Growmax Minori on a distributor reorder. Follow the suggested basket through buyer approval, stock review and dispatch.',
    topic: 'Pronto, Minori and the next order',
    need: 'A regular buyer has missed two restocks. Your rep wants to know what to offer, the buyer needs a purchase order number on file and the warehouse can only fill part of the request.',
    question: 'What can the buyer do once the rep has a quote ready?',
    test: 'Use six months of orders for a repeat buyer. Ask each assistant to show the last purchase behind its suggestion. Switch to the buyer’s account to see what the customer can review and accept.',
    strength:
      'Proton’s Pronto draws on distributor records to surface open quotes, recommend sales actions and prepare work for approval.',
    growmax:
      'Minori can prepare a repeat quote from past purchases. A dealer can accept an eligible quote with a PO number in Growmax, where staff can track each shipment.',
    steps: [
      'Find the overdue buyer and inspect their usual items.',
      'Review a repeat quote and enter the buyer’s PO reference.',
      'Open the resulting order and identify which lines can ship today.',
    ],
    source: 'https://www.proton.ai/pronto',
    first: '/ai-teammates/sales',
    second: '/dealer-portal-software',
  },
  {
    slug: 'sparklayer',
    exercise: [
      'Does a late reorder mean purchasing needs more stock?',
      'Suppose the buyer usually takes 12 filters. Four are free today and ten are expected on Thursday. Thursday’s shipment can cover the order if it arrives in time and no other customer has a claim on it. A Tuesday delivery still has a shortfall of eight.',
    ],
    budget: [
      'Growth',
      'Use a plan with purchasing for this scenario. Include storefront fees, connectors and routine support when comparing the cost of keeping an existing store.',
    ],
    label: 'SparkLayer',
    focus: 'AI sales',
    title: 'SparkLayer alternatives for B2B ordering and reorders',
    description:
      'Compare SparkLayer Pulse and Growmax on late reorders, AI-assisted quotes and stock checks. Trace one wholesale order from buyer to supplier.',
    topic: 'Reorder intelligence and purchasing',
    need: 'Your regular buyer orders filters every three weeks. This time they are late, the shelf is nearly empty and a supplier delivery is due on Thursday.',
    question: 'Can the rep quote the reorder without triggering a duplicate purchase?',
    test: 'Give both teams the same order history, current stock and open supplier order. Ask what the rep would see on Monday morning and which decisions still need a person.',
    strength:
      'SparkLayer Pulse prioritises customers who need attention and helps reps act on reorder opportunities through an existing online store.',
    growmax:
      'Schedule Minori’s Reorder nudge to prepare repeat quotes. When stock runs low, a separate agent can check incoming purchases before proposing another order.',
    steps: [
      'Identify the missed three-week buying cycle.',
      'Review the usual quantities in a proposed quote.',
      'Compare available stock and Thursday’s delivery with the shortfall.',
    ],
    source: 'https://www.sparklayer.io/pulse/',
    first: '/minori-ai/commerce-agents',
    second: '/ai-teammates/operations',
  },
  {
    slug: 'overjoy',
    exercise: [
      'Which customers should a rep call first?',
      'Group sample requests separately from repeat purchases. Sixty days without an order means roughly eight missed cycles for a weekly buyer. A shop that normally buys quarterly may still be on schedule. Check unresolved complaints before contacting either group.',
    ],
    budget: [
      'Commerce',
      'Model a team managing 300 active accounts. Compare the cost per retailer that buys again with the cost of finding and qualifying a new retailer.',
    ],
    label: 'Overjoy',
    focus: 'AI sales',
    title: 'Overjoy alternatives for wholesale sales',
    description:
      'Compare Overjoy and Growmax for wholesale growth. Test how each team identifies inactive accounts, checks previous purchases and prepares a repeat sale.',
    topic: 'Retail prospecting and wholesale retention',
    need: 'You have 300 retail accounts. Some only bought samples. Others used to restock every Friday. Which accounts would you call first after 60 days of silence?',
    question: 'Is the next sale more likely to come from a new shop or a regular that went quiet?',
    test: 'Bring a target retailer profile and a separate list of customers with order history. Compare the work needed to find a new stockist with the work needed to win back an established account.',
    strength:
      'Overjoy helps brands find retail buyers, manage wholesale opportunities and follow up when a retailer is due to reorder.',
    growmax:
      'Minori’s Lost-customer watch identifies previously active buyers. A rep can inspect their order lines and use past quantities to prepare a fresh quote.',
    steps: [
      'Separate one-time sample buyers from regulars.',
      'Check the last purchase date and spend for a lapsed account.',
      'Price the customer’s usual mix and review current availability.',
    ],
    source: 'https://www.overjoy.ai/',
    first: '/ai-teammates/marketing',
    second: '/ai-teammates/sales',
  },
  {
    slug: 'zoey',
    exercise: [
      'How do I compare the monthly cost per active buyer?',
      'For a team serving 100 active accounts, divide the monthly subscription, add-ons and operating costs by 100. Repeat at 250 accounts and check which limits change. Track order volume separately so one large retailer cannot skew the comparison.',
    ],
    budget: [
      'Commerce',
      'Include the staff using both sales channels. Add any required migration and training costs to the first year before comparing annual totals.',
    ],
    label: 'Zoey',
    focus: 'B2B commerce',
    title: 'Zoey alternatives for B2B ecommerce',
    description:
      'Compare Zoey and Growmax for a wholesale portal and rep app. Test a missed reorder and estimate costs for your actual buyers, staff and monthly orders.',
    topic: 'Buyer portals and sales rep apps',
    need: 'A buyer places most orders online but asks their rep for help with seasonal stock. You want to know what the rep can see before a visit and what that service costs per active account.',
    question: 'Can the rep spot a missing order before the buyer calls?',
    test: 'Use your own staff count, active accounts, order volumes and expected AI usage. Ask for a written annual total covering both apps, implementation, connectors and support. Divide by active accounts.',
    strength:
      'Zoey combines a self-service ordering portal with a mobile app for reps who take orders online or offline.',
    growmax:
      'Minori can flag a missed buying cycle and prepare a draft for review. Growmax includes the rep app, customer app and AI credits on every plan.',
    steps: [
      'Reorder from the portal and find the result as the rep.',
      'Check what happens when that buyer misses the next purchase.',
      'Calculate annual cost per active account at two order volumes.',
    ],
    source: 'https://www.zoey.com/pricing/',
    first: '/sales-rep-app',
    second: '/customer-app',
  },
  {
    slug: 'pepperi',
    exercise: [
      'What should the buyer see when a promotion expires offline?',
      'Suppose the offer reduced each case by $2. If the offer expires before the final price check, the eight-case order could cost $16 more. Compare the queued and confirmed totals. Confirm the new terms with the shop and check that only eight cases are on order.',
    ],
    budget: [
      'Commerce',
      'For a rep team taking orders, count devices, staff access and support. Price route planning separately if the field team needs it.',
    ],
    label: 'Pepperi',
    focus: 'Field sales',
    title: 'Pepperi alternatives for field sales',
    description:
      'Compare Pepperi and Growmax for retail visits and offline ordering. Follow a field order through reconnection, price review and warehouse dispatch.',
    topic: 'Retail execution and offline orders',
    need: 'A rep sells six cases in a supermarket basement. The buyer wants eight before the rep leaves, and a promotion expires while the phone is offline.',
    question: 'What does the rep see if the final price changes after the visit?',
    test: 'Take a synced device offline. Have the rep change the order while the sales desk updates the offer. Reconnect and ask the team to explain the final price before dispatch.',
    strength:
      'Pepperi combines mobile order taking with retail execution and trade promotions, including offline work for field reps.',
    growmax:
      'Reps can edit a queued order before it syncs. Once connected, they can check the confirmed total and the desk can follow outstanding quantities through fulfilment.',
    steps: [
      'Capture six cases without a connection.',
      'Edit the queued order to eight and end the promotion.',
      'Reconnect and verify the price, quantity and number of orders received.',
    ],
    source: 'https://www.pepperi.com/platform-overview/',
    first: '/sales-rep-app',
    second: '/order-management',
  },
  {
    slug: 'skynamo',
    exercise: [
      'Which previous order should the rep use on Monday?',
      'Start with Friday’s online order. If the dealer took four packs of six instead of four packs of twelve, its last restock was 24 units smaller. Ask which pack the store wants next and check the supplying depot before offering a date.',
    ],
    budget: [
      'Growth',
      'Model two warehouses and field planning in the same subscription. Include the cost of keeping branch stock current on the rep’s device.',
    ],
    label: 'Skynamo',
    focus: 'Field sales',
    title: 'Skynamo alternatives for field sales teams',
    description:
      'Compare Skynamo and Growmax on what happens between sales visits. Test a customer reorder, rep preparation and a shortage across two warehouses.',
    topic: 'Account management between visits',
    need: 'The rep last visited on Tuesday. On Friday the dealer ordered a smaller pack online. By Monday one warehouse has run out and the next site visit is already booked.',
    question: 'Will the rep know what changed before walking back into the store?',
    test: 'Pick a dealer served by both a rep and a customer portal. Ask the rep to find the latest purchase and explain which warehouse could cover the next order while the buyer is on the phone.',
    strength:
      'Skynamo combines field and portal orders with account insights, and lets reps place orders offline at a customer site.',
    growmax:
      'A connected rep can ask Minori for the last purchase and check availability by warehouse. The buyer can reorder through the customer app between visits.',
    steps: [
      'Place a smaller repeat order through the buyer channel.',
      'Ask the visiting rep to identify the new pack and quantity.',
      'Check what each warehouse has available before taking the next order.',
    ],
    source: 'https://skynamo.com/',
    first: '/sales-rep-app',
    second: '/inventory-management',
  },
  {
    slug: 'zotok',
    exercise: [
      'Can a WhatsApp request be priced from the message alone?',
      'A 32 A rating leaves the trip curve and box quantity open. Two boxes of six and two boxes of twelve are different offers. Keep the message as the buyer’s reference, confirm the variant and unit, then compare the draft with the original request.',
    ],
    budget: [
      'Commerce',
      'Price a shared sales desk. Get a separate estimate for any WhatsApp connection, message fees and work needed to carry the conversation into the order record.',
    ],
    label: 'ZöTok',
    focus: 'ERP & operations',
    title: 'ZöTok alternatives for B2B distribution',
    description:
      'Compare ZöTok and Growmax for distributor orders and collections. Follow a WhatsApp enquiry through product clarification, a formal quote and an invoice.',
    topic: 'WhatsApp enquiries and formal quotations',
    need: 'A retailer sends a WhatsApp message asking for “two boxes of 32A breakers”. The range has two trip curves and several pack sizes. The retailer also owes part of the last invoice.',
    question: 'Where does the rep confirm the exact part and the buyer’s balance?',
    test: 'Bring the original request and a sample account statement. Ask what can happen inside WhatsApp, which information needs to move to another system and who checks it before an order is confirmed.',
    strength:
      'ZöTok supports distributor ordering and quantity offers on WhatsApp and helps teams reconcile payment collections.',
    growmax:
      'Enter the enquiry in Growmax, confirm the breaker type and pack with Minori, then review the quote. Staff can check the previous invoice and apply a collection to it.',
    steps: [
      'Clarify the trip curve and units per box with the buyer.',
      'Review the matching product and agree the quoted price.',
      'Record the payment against the prior invoice and check the balance.',
    ],
    source: 'https://www.zotok.ai/distributors',
    first: '/ai-quoting',
    second: '/revenue-platform',
  },
  {
    slug: 'beatroute',
    exercise: [
      'What should happen when a restock crosses the branch limit?',
      'For a $500 limit, a basket worth $480 starts below the threshold. Adding one $40 carton takes it to $520. In the dealer portal the approver should see a request. Check the final basket and the resulting order separately. Verify mobile coverage in your own setup.',
    ],
    budget: [
      'Growth',
      'Include buyer approvals, the required mobile access and any cost of delivering offers to a dealer network.',
    ],
    label: 'BeatRoute',
    focus: 'Field sales',
    title: 'BeatRoute alternatives for dealer ordering',
    description:
      'Compare BeatRoute and Growmax for distributor self-service. Test a dealer app reorder, a purchase above the branch limit and head-office approval.',
    topic: 'Dealer apps and purchasing controls',
    need: 'A dealer restocks from a phone between rep visits. A larger carton size pushes the basket above the branch buyer’s spending limit. Head office needs to check it before purchase.',
    question: 'Can a branch buyer keep ordering while a manager controls larger purchases?',
    test: 'Use two logins at the same dealer, one for a branch buyer and one for the approver. Check how an offer reaches the buyer and when the seller actually receives the order.',
    strength:
      'BeatRoute’s B2B customer app lets dealers place orders and receive trade promotion alerts between rep visits.',
    growmax:
      'Dealers can reorder in the customer app. For controlled purchases, a configured approval limit in the portal lets a manager review a larger basket before checkout.',
    steps: [
      'Repeat an order from a phone and change the carton size.',
      'Build a portal basket above the branch buyer’s limit.',
      'Review as the manager and verify when the sales order appears.',
    ],
    source: 'https://beatroute.io/platform/b2b-customer-app/',
    first: '/customer-app',
    second: '/dealer-portal-software',
  },
  {
    slug: 'b2b-wave',
    exercise: [
      'How do I verify a quantity discount on a saved list?',
      'Set a sample price of $20 per case below ten cases and $18 from ten. One café buying six owes $120 before tax. A second buying twelve owes $216. Reopen the saved list and check that the larger basket has not changed the other café’s quantity.',
    ],
    budget: [
      'Commerce',
      'For a team supporting several cafés, compare buyer logins, active accounts and rep ordering. Ask what changes when more locations join the account.',
    ],
    label: 'B2B Wave',
    focus: 'B2B commerce',
    title: 'B2B Wave alternatives for wholesale ordering',
    description:
      'Compare B2B Wave with Growmax for repeat wholesale orders. Try a shared buying list, a change in case quantity and a current volume price.',
    topic: 'Recurring baskets and volume prices',
    need: 'Three café managers use the same weekly supply list. One doubles the cups, another skips lids and the last one needs the usual order at this week’s prices.',
    question: 'Can buyers reuse the same list without accidentally using an old price?',
    test: 'Build a list with a product sold by the case and a second item with a volume break. Let two buyers open it separately. Record what changes in the saved list and what stays in each cart.',
    strength:
      'B2B Wave gives wholesalers tools to personalise the products and prices buyers see and automate order processing.',
    growmax:
      'Growmax saves packs and quantities on a shared buying list. Buyers see current prices when they open it and can check the effect of changing the order size.',
    steps: [
      'Share the regular café supply list.',
      'Change the cup quantity across a volume break.',
      'Reopen the list as another buyer and check the total.',
    ],
    source: 'https://www.b2bwave.com/',
    first: '/b2b-ecommerce',
    second: '/customer-app',
  },
  {
    slug: 'shopify-plus-b2b',
    exercise: [
      'Which quantity should determine the project price?',
      'An order for 80 fittings could contain 50 of one model, 20 of another and ten of a third. Check whether the discount applies per variant or across the family. Compare the result with the signed offer and keep the site delivery details with the buyer’s PO.',
    ],
    budget: [
      'Commerce',
      'Estimate the cost of the wholesale team alongside the retail store you plan to keep. Include the work of maintaining shared products.',
    ],
    label: 'Shopify Plus B2B',
    focus: 'B2B commerce',
    title: 'Shopify Plus B2B alternatives for wholesale',
    description:
      'Compare Shopify Plus B2B with Growmax for a dealer sale. Test volume pricing, a project quote from a spreadsheet and the handoff to a field rep.',
    topic: 'Retail stores expanding into wholesale',
    need: 'Shoppers buy one light fitting at a time. A contractor wants prices for 80 fittings across three models, with a purchase order reference and a delivery to site.',
    question: 'Which parts of a project sale should run through your existing retail store?',
    test: 'Put the same light fitting through a retail checkout and a wholesale enquiry. Ask each team to identify the storefront, apps and services needed to support both, including the rep’s work away from the store.',
    strength:
      'Shopify supports B2B and consumer sales alongside each other, with wholesale quantity breaks and promotions.',
    growmax:
      'In Growmax, a sales rep can prepare a project quote with Minori. A dealer can accept an eligible quote and enter the purchase order number in the portal.',
    steps: [
      'Check the volume price for each fitting.',
      'Request a quote using the contractor’s spreadsheet.',
      'Add the project PO and verify delivery details on the order.',
    ],
    source: 'https://www.shopify.com/plus/solutions/b2b-ecommerce',
    first: '/dealer-portal-software',
    second: '/ai-quoting',
  },
  {
    slug: 'bigcommerce-b2b',
    exercise: [
      'What should the hotel see after the first delivery?',
      'On a 40-carton order, 26 delivered leaves 14 due. Ask the buyer to find the shipment reference. Have the warehouse confirm the open quantity and the date for the remainder. Reconcile that answer with the original order before entering a replacement.',
    ],
    budget: [
      'Commerce',
      'Price the team that handles portal orders and split deliveries. Ask how much it costs to expose a new delivery status in the buyer’s account.',
    ],
    label: 'BigCommerce B2B',
    focus: 'B2B commerce',
    title: 'BigCommerce B2B alternatives for buyer portals',
    description:
      'Compare BigCommerce B2B Edition and Growmax for customer portals, quote requests and order history. Test a delivery split across two shipments.',
    topic: 'Buyer portals and order status',
    need: 'A hotel group orders linen for a reopening. The buyer asked for a quote online and agreed a split delivery with the rep. The site manager now wants to know which cartons are still due.',
    question: 'Can the buyer and the warehouse explain the same delivery status?',
    test: 'Start in the buyer portal, then hand the quote to the account manager. Compare the order history with the warehouse record after the first shipment. Ask which changes need developer work.',
    strength:
      'BigCommerce B2B Edition offers a customisable buyer portal for company accounts, quote requests and order history.',
    growmax:
      'An accepted quote can become a Growmax sales order. Staff can record separate shipments against it and buyers can look up shipment details in the portal.',
    steps: [
      'Request a quote for 16 cartons.',
      'Agree on the price and ship 10 cartons.',
      'Check the six outstanding cartons with the rep and review buyer tracking.',
    ],
    source: 'https://docs.bigcommerce.com/developer/docs/b2b-edition/storefront/buyer-portal/overview',
    first: '/b2b-ecommerce',
    second: '/order-management',
  },
  {
    slug: 'magento-b2b',
    exercise: [
      'How can we test an approval extension before migrating?',
      'Use the same buyer below and above the spending limit. Change the buyer’s branch, then try an order with two types of equipment. Record which rules are configurable and which require development. Test who can act when the usual manager is away.',
    ],
    budget: [
      'Growth',
      'Include buyer approvals. Request a separate estimate for adapting the rules that your existing extensions implement.',
    ],
    label: 'Magento B2B',
    focus: 'B2B commerce',
    title: 'Magento B2B alternatives for distributors',
    description:
      'Compare Adobe Commerce B2B and Growmax on buying lists, purchase approvals and customer access. Audit the custom work behind a recurring parts order.',
    topic: 'Buying lists and approval extensions',
    need: 'A maintenance team uses a customised Magento store to restock service kits. One extra motor pushes a routine purchase over budget. Your developers want to know which extensions to keep.',
    question: 'Which approval rules justify custom development?',
    test: 'Bring the approval rule your buyers use most and a second rule that needs custom code today. Ask each team to configure one, explain any gaps in the other and estimate maintenance after an upgrade.',
    strength:
      'Adobe Commerce supports requisition lists, bulk SKU entry and purchase approval workflows defined by the buyer.',
    growmax:
      'Growmax lets buyers reuse a parts list. With buyer approvals enabled, a checkout above the configured limit goes to a designated approver on the dealer’s account.',
    steps: [
      'Build the regular kit from a saved list.',
      'Add a motor that crosses the buyer’s limit.',
      'Review as the approver and check when the seller gets the order.',
    ],
    source: 'https://business.adobe.com/products/magento/b2b-ecommerce',
    first: '/solutions/spare-parts-ecommerce',
    second: '/dealer-portal-software',
  },
  {
    slug: 'sana-commerce',
    exercise: [
      'What should happen when an ERP price changes after a quote?',
      'A valid quote for ten pumps at $120 each carries a $1,200 value before tax. If the current price rises to $125, a fresh basket totals $1,250. Confirm which record preserves the $50 difference and where the ERP team can review it.',
    ],
    budget: [
      'Scale',
      'If using Growmax APIs, add the ERP project, interface testing and support for failed updates to the subscription.',
    ],
    label: 'Sana Commerce',
    focus: 'ERP & operations',
    title: 'Sana Commerce alternatives for B2B sales',
    description:
      'Compare Sana Commerce and Growmax for SAP or Dynamics environments. Check where stock and prices come from when a buyer accepts an earlier quote.',
    topic: 'ERP pricing and distributor quotes',
    need: 'Your sales desk quoted a pump on Friday. The ERP catalogue changed on Monday. On Tuesday the buyer accepts the original offer and asks for a delivery date.',
    question: 'Which system decides the price when the buyer accepts a quote?',
    test: 'Use the exact ERP product and version you run. Ask for an example with both a fresh online order and a valid older quote. Have the team trace the price source and describe how failed updates are recovered.',
    strength:
      'Sana Commerce connects B2B ordering to SAP or Microsoft Dynamics for ERP pricing and stock availability.',
    growmax:
      'Growmax preserves the quoted price at conversion and records price differences for review. Validate your ERP connection separately, including who owns stock updates.',
    steps: [
      'Save Friday’s quote and record the price source.',
      'Update the catalogue and start a new purchase.',
      'Convert the earlier quote and explain the two prices.',
    ],
    source: 'https://www.sana-commerce.com/',
    first: '/order-management',
    second: '/inventory-management',
  },
  {
    slug: 'orocommerce',
    exercise: [
      'Do separate branches need separate dealer accounts?',
      'Start with who may see financial records. If both sites share a statement, test branch order visibility under one account. When the branches need confidential invoices or balances, discuss separate accounts before importing buyers. Test a search for a known invoice as each user.',
    ],
    budget: [
      'Growth',
      'Include buyer approval rules and the intended account structure. Confirm whether a separate dealer record for each branch changes your active account count.',
    ],
    label: 'OroCommerce',
    focus: 'B2B commerce',
    title: 'OroCommerce alternatives for dealer portals',
    description:
      'Compare OroCommerce and Growmax for multi-branch customers. Test dealer roles, order visibility and which purchases need head-office approval.',
    topic: 'Multi-branch dealer access',
    need: 'Two branches order from one account. Local teams manage their own purchases while head office approves larger baskets and checks the combined balance.',
    question: 'Which records should a branch buyer be able to see?',
    test: 'Prepare three logins and a simple grid of who may see orders, quotes, invoices and account balances. Use actual screens to check each permission before signing off on the account design.',
    strength:
      'OroCommerce lets teams configure transaction workflows, including approval rules tied to a role or customer.',
    growmax:
      'Growmax can limit order views to assigned branches and a buyer’s own orders. Quotes, invoices and balances remain shared across the dealer account.',
    steps: [
      'Create a purchase at each branch.',
      'Check orders and invoices as the other branch buyer.',
      'Compare those screens with the head-office administrator’s view.',
    ],
    source: 'https://oroinc.com/b2b-ecommerce/',
    first: '/dealer-portal-software',
    second: '/b2b-ecommerce',
  },
  {
    slug: 'salesforce-commerce',
    exercise: [
      'How many motors should purchasing order?',
      'A sale for 50 with 38 free leaves a gap of 12. If four more are already due before the required date, the remaining gap is eight. Check outstanding supplier orders before accepting the quantity suggested from the unshipped sales lines.',
    ],
    budget: [
      'Growth',
      'Include purchasing. Estimate the cost of sharing order status with the CRM separately and identify which team will maintain the connection.',
    ],
    label: 'Salesforce Commerce',
    focus: 'B2B commerce',
    title: 'Salesforce Commerce alternatives for B2B',
    description:
      'Compare Salesforce B2B Commerce and Growmax for rep-assisted sales. Test how a buyer request becomes a quote and a supplier purchase for missing items.',
    topic: 'Account sales and supplier follow-through',
    need: 'A key account wants 50 replacement motors for a new plant. Sales has the enquiry and purchasing needs to source 12 motors. The account manager needs a reliable date for the customer.',
    question: 'Can the account owner see when the missing motors are due?',
    test: 'Start from the customer record and follow the request into purchasing. Note where staff retype codes, where they check supplier dates and which roles can see costs.',
    strength:
      'Salesforce B2B Commerce gives buyers account-specific catalogues, purchasing permissions and negotiated prices.',
    growmax:
      'For an eligible sale, purchasing can create a linked supplier order from unshipped lines. A rep can check the expected date from the sale without needing access to supplier costs.',
    steps: [
      'Prepare a quote for the plant and convert it to an order.',
      'Review the shortfall and order the 12 missing motors.',
      'Find the expected date while signed in as the account rep.',
    ],
    source: 'https://www.salesforce.com/commerce/b2b-ecommerce/',
    first: '/purchase-order-management',
    second: '/order-management',
  },
  {
    slug: 'sap-commerce-cloud',
    exercise: [
      'What makes an SAP pilot ready for another division?',
      'Submit one order for three cases of 12. Check whether SAP records three cases or 36 individual units, then reconcile price, ship-to and acknowledgement. Repeat after a rejected message and confirm that the correction leaves a single accepted sales order.',
    ],
    budget: [
      'Scale',
      'Use the API plan as a reference when external access is required. SAP integration is scoped separately. Request estimates for the first division and each subsequent rollout.',
    ],
    label: 'SAP Commerce Cloud',
    focus: 'ERP & operations',
    title: 'SAP Commerce Cloud alternatives for B2B',
    description:
      'Compare SAP Commerce Cloud with Growmax for a distributor rollout. Test material codes, units of sale, branch access and the order returned to SAP.',
    topic: 'SAP commerce projects and dealer rollout',
    need: 'A manufacturer wants one distributor division online first. Headquarters owns material codes and pack sizes in SAP. The division needs to take dealer orders by phone, online and in person.',
    question: 'What does the first division need to prove before the next one launches?',
    test: 'Use a sample of materials with different sales units, two branches and a named SAP release. Require a working demonstration of each proposed data exchange and a plan for rejected orders.',
    strength:
      'SAP Commerce Cloud manages product content and catalogues across multiple channels and supports both business and consumer commerce.',
    growmax:
      'Growmax has connected a spare parts portal to SAP ECC for Schwing Stetter. Start your rollout with a dealer and a rep, then verify stock ownership and order exchange on your SAP release.',
    steps: [
      'Map the material number, selling unit and delivery address.',
      'Compare a dealer order with a rep order for the same pack.',
      'Verify the proposed SAP posting and test a rejected material.',
    ],
    source: 'https://www.sap.com/products/crm/commerce-cloud.html',
    first: '/revenue-platform',
    second: '/dealer-portal-software',
  },
  {
    slug: 'corevist',
    exercise: [
      'Which part of a field quote should we check in SAP first?',
      'Match the engineer’s selected kit to the material number and sales unit. If the dealer needs six and the plant can release four, agree whether to order four now or wait. Confirm that the SAP document and dealer confirmation show the same agreed quantity.',
    ],
    budget: [
      'Scale',
      'For an API project, include interface setup, SAP-side work, service engineer access and testing. The subscription alone does not cover an SAP implementation.',
    ],
    label: 'Corevist',
    focus: 'ERP & operations',
    title: 'Corevist alternatives for SAP B2B customer portals',
    description:
      'Compare Corevist with Growmax for SAP B2B commerce. Test a field quote, a dealer order and the SAP record behind a spare parts request.',
    topic: 'SAP customer portals and service sales',
    need: 'A service engineer visits a stalled machine. The engineer identifies a replacement part, the dealer approves the purchase and the factory needs an order in SAP before it can dispatch.',
    question: 'How does a site visit become an order the dealer can track?',
    test: 'Bring the spare part number, a sold-to account and a different ship-to address. On your SAP release, check which values come from SAP and how the sales desk handles a price or stock exception.',
    strength:
      'Corevist gives manufacturers a customer portal that draws pricing, availability, order status and shipment information directly from SAP.',
    growmax:
      'Growmax supports parts enquiries from both field staff and dealers. Schwing Stetter used a Growmax portal connected to SAP ECC so service engineers could prepare quotes on site.',
    steps: [
      'Find the spare part and confirm its sales unit.',
      'Create a field quote and review it as the dealer.',
      'Trace the accepted order to SAP and check the shipment reference.',
    ],
    source: 'https://www.corevist.com/',
    first: '/solutions/spare-parts-ecommerce',
    second: '/sales-rep-app',
  },
  {
    slug: 'dynamics-365-commerce',
    exercise: [
      'What if the second depot has enough cartons on the shelf?',
      'Suppose the depot has 18 cartons and 12 are reserved. Only six are free, so a rep promising ten is still four short. Check the transfer date, the sales unit and any branch transactions awaiting sync before giving the buyer a delivery date.',
    ],
    budget: [
      'Growth',
      'Include multi-warehouse transfers. Compare the additional cost of retaining your point of sale and keeping its stock movements in sync.',
    ],
    label: 'Dynamics 365 Commerce',
    focus: 'ERP & operations',
    title: 'Dynamics 365 Commerce alternatives for B2B',
    description:
      'Compare Microsoft Dynamics 365 Commerce and Growmax. Test stock availability when a branch sale and a field order compete for the same units.',
    topic: 'Branch sales and warehouse availability',
    need: 'A branch sells the last available carton while a field rep is discussing a large order. Another depot holds stock, but some units are reserved for tomorrow’s deliveries.',
    question: 'Which stock can the rep promise without delaying another customer?',
    test: 'Map where retail point of sale is essential. Then ask staff to show the selling quantity available to a wholesale rep before and after the branch sale, including any delay between systems.',
    strength:
      'Microsoft Dynamics 365 Commerce combines retail point of sale, digital commerce and B2B self-service purchasing.',
    growmax:
      'Minori can show available and reserved quantities by warehouse and prepare a transfer for review. Include the existing point of sale separately in your design.',
    steps: [
      'Commit the last carton to a local order.',
      'Check available units across two depots.',
      'Review a transfer proposal against existing reservations.',
    ],
    source: 'https://www.microsoft.com/en-us/dynamics-365/products/commerce',
    first: '/inventory-management',
    second: '/sales-rep-app',
  },
  {
    slug: 'oracle-commerce',
    exercise: [
      'Can a manager’s approval override a seller’s credit limit?',
      'A branch manager can approve the buyer’s spend. The seller still checks credit separately. For a $10,000 credit limit and $9,000 current exposure, a new $1,500 credit order is $500 above the limit if nothing else changes. Test who can authorise that exception.',
    ],
    budget: [
      'Growth',
      'Count buyer approvals, finance users and the number of dealer accounts. Ask each vendor to include any work needed for the credit policy.',
    ],
    label: 'Oracle Commerce',
    focus: 'ERP & operations',
    title: 'Oracle Commerce alternatives for distributors',
    description:
      'Compare Oracle Commerce with Growmax for account-based sales. Test branch delivery addresses, dealer permissions and a credit limit at confirmation.',
    topic: 'Account structures and credit checks',
    need: 'A buyer places a large order for a second site. The account has unpaid invoices. The branch manager can approve the purchase for the dealer, but your credit controller also needs to check exposure.',
    question: 'Who has authority to release the order at each company?',
    test: 'Draw the customer’s account structure and bring a test order that crosses a credit limit. Identify who can approve the buyer’s request and who can override the seller’s credit policy. Record both decisions.',
    strength:
      'Oracle Commerce uses accounts, contacts and contracts to manage business access, including organisations with subaccounts.',
    growmax:
      'A dealer can set its own purchase approval limit. Growmax separately checks credit exposure at confirmation for orders on terms and restricts overrides to authorised staff.',
    steps: [
      'Choose the second site’s shipping address.',
      'Review the basket as the dealer’s approver.',
      'Attempt confirmation above the credit limit as a standard rep.',
    ],
    source:
      'https://docs.oracle.com/en/cloud/saas/cx-commerce/21d/uoccs/understand-accounts-contacts-and-contracts.html',
    first: '/order-management',
    second: '/dealer-portal-software',
  },
  {
    slug: 'netsuite-suitecommerce',
    exercise: [
      'How can finance check a short shipment against an invoice?',
      'Start with the 30 cartons ordered and subtract the 20 shipped. Ten are still open. Compare the invoice quantity with the agreed billing policy. If the customer pays for the first 20, check which invoice receives the payment before sending a reminder.',
    ],
    budget: [
      'Growth',
      'Include the purchasing work needed to source the remaining cartons. Quote ERP exchange and reconciliation support separately.',
    ],
    label: 'NetSuite SuiteCommerce',
    focus: 'ERP & operations',
    title: 'NetSuite SuiteCommerce alternatives for B2B',
    description:
      'Compare NetSuite SuiteCommerce with Growmax for B2B reorders. Trace a partial delivery, the supplier order for the balance and the invoice the buyer sees.',
    topic: 'Buyer accounts and fulfilment records',
    need: 'A buyer reorders 30 cartons. The warehouse ships 20 today and sources the rest. Finance needs to explain which delivery an invoice covers when the customer checks their account.',
    question: 'Can everyone reconcile what was ordered, delivered and billed?',
    test: 'Use a historical order that required two deliveries. Ask the team to reproduce it in the proposed setup, then compare quantities and references in the buyer account and your ERP. Include any connector costs.',
    strength:
      'NetSuite SuiteCommerce MyAccount gives buyers purchase history, quote management, reordering and payment options.',
    growmax:
      'Staff can record a partial shipment, link a purchase order to the outstanding lines and check what is still due. The dealer portal lets buyers review their invoices.',
    steps: [
      'Repeat the 30-carton order and ship 20.',
      'Link a supplier purchase to the remaining ten.',
      'Complete delivery and reconcile the invoice with the buyer’s records.',
    ],
    source: 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/chapter_159786656208.html',
    first: '/order-management',
    second: '/purchase-order-management',
  },
  {
    slug: 'woocommerce-b2b',
    exercise: [
      'Which changes should trigger a new quote on a repeat order?',
      'A buyer can repeat the same SKU at the current price. If the box changes from 12 units to eight, the old six-box order now yields 48 units instead of 72. Confirm the quantity the dealer actually needs and agree a fresh offer if the commercial terms change.',
    ],
    budget: [
      'Solo',
      'For one seller with a small account list, compare the subscription with the full cost of WordPress hosting, extensions, upgrades and ongoing support.',
    ],
    label: 'WooCommerce B2B',
    focus: 'B2B commerce',
    title: 'WooCommerce B2B alternatives for wholesale',
    description:
      'Compare WooCommerce wholesale extensions with Growmax. Test restricted dealer access, quote acceptance, mobile reordering and ongoing maintenance.',
    topic: 'WordPress wholesale extensions',
    need: 'Your WordPress catalogue started as a way to show products. Today a dealer signs in to request a price, sends a PO to a rep and phones again next month to place the same order.',
    question: 'How much work does a repeat sale take after the first quote?',
    test: 'Write down the plugins, hosting, updates and staff time needed for the current workflow. Repeat the sale with a buyer on a phone and include the cost of supporting that path after updates.',
    strength:
      'The B2B for WooCommerce extension adds business registration, user roles and negotiated quote handling to WooCommerce.',
    growmax:
      'Growmax can require a dealer sign-in, turn an accepted quote into an order and let the buyer repeat a past purchase in the customer app at today’s prices.',
    steps: [
      'Open the protected catalogue as a guest and as a dealer.',
      'Review and accept a quote for a first purchase.',
      'Repeat the order on a phone after changing the pack quantity.',
    ],
    source: 'https://woocommerce.com/products/b2b-for-woocommerce/',
    first: '/b2b-ecommerce',
    second: '/customer-app',
  },
  {
    slug: 'zoho-commerce',
    exercise: [
      'What should we check when a product pack changes in Zoho Inventory?',
      'Take one item sold as a single unit and a case of ten. Change the case size in the agreed master system and inspect both products in the proposed connection. Verify the displayed unit price, case quantity and the treatment of existing quotations before rollout.',
    ],
    budget: [
      'Growth',
      'Connecting Growmax to Zoho Inventory requires Growth or Scale. Budget separately for the Zoho Inventory subscription, field mapping and testing.',
    ],
    label: 'Zoho Commerce',
    focus: 'B2B commerce',
    title: 'Zoho Commerce alternatives for B2B sales',
    description:
      'Compare Zoho Commerce and Growmax for a business using Zoho Inventory. Follow a product change through a rep quote, online order and stock check.',
    topic: 'Zoho Inventory and wholesale selling',
    need: 'Your operations team uses Zoho Inventory. Sales now needs to quote large enquiries, while smaller customers want to reorder online using familiar item codes.',
    question: 'Where should the product change first, and when will a rep see it?',
    test: 'Use a product sold in two pack sizes. Ask for a field-by-field walkthrough of the proposed connection, including update direction, frequency and the steps for recovering a failed update.',
    strength:
      'Zoho Commerce provides online store design, product management and checkout within the wider Zoho suite.',
    growmax:
      'Growmax supports a Zoho Inventory connection alongside rep quoting and self-service ordering. Check the specific fields and sync direction required for your setup.',
    steps: [
      'Update a pack description in the agreed source system.',
      'Find that pack in a rep quote and a buyer’s basket.',
      'Submit one sale and reconcile quantities in both systems.',
    ],
    source: 'https://www.zoho.com/commerce/',
    first: '/ai-quoting',
    second: '/b2b-ecommerce',
  },
  {
    slug: 'handshake',
    exercise: [
      'How should we move the first ten retailers to a direct portal?',
      'Match each store to a trading account and confirm the authorised buyer. Rebuild one familiar basket using current SKUs and packs. Ask the buyer to reorder without assistance and record where they need help. Keep a separate plan for finding new retailers.',
    ],
    budget: [
      'Solo',
      'For ten active stores managed by one seller, include the cost of maintaining the catalogue and acquiring new accounts outside the portal.',
    ],
    label: 'Handshake',
    focus: 'B2B commerce',
    title: 'Handshake alternatives for wholesale buyers',
    description:
      'Moving buyers from Shopify’s Handshake marketplace? Plan a direct wholesale channel, check dealer access and test the second order from a phone.',
    topic: 'Moving from marketplace to dealer sales',
    need: 'Retailers discovered your brand on Shopify’s Handshake marketplace. Now you want to give the stores that still buy from you a direct way to restock without calling a rep.',
    question: 'How will a returning retailer find the right products again?',
    test: 'Separate how new retailers discover your range from how existing accounts place orders. Give a current retailer the direct ordering link and watch them complete a first purchase and a restock.',
    strength:
      'Shopify’s historical Handshake marketplace let suppliers promote a wholesale profile and attract first orders from retailers.',
    growmax:
      'Growmax supports direct dealer relationships. Buyers can sign in to a private catalogue, save a buying list and use the customer app to repeat a purchase.',
    steps: [
      'Give a retailer access to the wholesale catalogue.',
      'Buy a mixed case and save the usual products.',
      'Repeat the purchase on a phone and check the delivery address.',
    ],
    source: 'https://changelog.shopify.com/posts/handshake-the-ordering-widget',
    first: '/dealer-portal-software',
    second: '/customer-app',
  },
  {
    slug: 'tradegecko',
    exercise: [
      'What stock balance should we expect after the first receipt?',
      'With 40 on hand and 15 reserved, 25 are free. Receive ten of the 25 ordered from the supplier. That leaves 50 on hand, 35 free and 15 still due, assuming no other movements. Check each figure before opening the catalogue to buyers.',
    ],
    budget: [
      'Growth',
      'Include purchasing and receiving. Budget separately for mapping variants, reconciling open orders and retaining historical records.',
    ],
    label: 'TradeGecko',
    focus: 'ERP & operations',
    title: 'TradeGecko alternatives for order management',
    description:
      'Planning a TradeGecko migration? Test SKU mapping, opening stock, partial supplier receipts and outstanding sales orders in Growmax before cutover.',
    topic: 'Inventory and order migration',
    need: 'An older inventory export shows 40 units on the shelf and a purchase order for 25 more. A customer has already bought 15. Before moving systems, you need to agree what is free to sell.',
    question: 'Can your team explain every unit before the next order arrives?',
    test: 'Bring a small, anonymised export of variants, open sales and outstanding purchases. Map the item codes and reconcile starting quantities by location. Agree how to retain historic references before moving live stock.',
    strength:
      'TradeGecko brought inventory and sales orders from multiple channels together for small businesses, as Intuit documented in its acquisition announcement.',
    growmax:
      'Growmax separates available and reserved stock by warehouse. Purchasing can record a partial goods receipt and check which quantities are still due from the supplier.',
    steps: [
      'Map the original item code and confirm 40 units on hand.',
      'Reserve 15 for the open sale and check availability.',
      'Receive ten against the purchase order and explain what is still due.',
    ],
    source:
      'https://www.intuit.com/blog/news-social/intuit-quickbooks-adds-omni-channel-commerce-capabilities-by-acquiring-tradegecko/',
    first: '/inventory-management',
    second: '/purchase-order-management',
  },
]

const comparisonPath = (slug: string) => '/comparisons/' + slug + '-alternatives'

export const vendors = comparisons.map(
  ({ slug, label, title, description, topic, need, test, question, source, first, second }) => ({
    path: comparisonPath(slug),
    label,
    title,
    description,
    topic,
    need,
    test,
    question,
    source,
    first,
    second,
  }),
)

// A plan sets a reference point for comparison. Integration projects and sample
// order values are separate from the subscription. Expose identical answers to
// the comparison page, structured data and the full discovery guide.
function questionsFor(v: Comparison): [string, string][] {
  const [name, scope] = v.budget
  const plan = plans.find((p) => p.name === name)
  if (!plan) throw new Error('Unknown comparison plan: ' + name)
  const monthly = plan.price.toLocaleString('en-US')
  return [
    ['How does Growmax compare with ' + v.label + ' for this workflow?', v.strength + ' ' + v.growmax],
    v.exercise,
    [
      'Which costs should we include when comparing ' + v.label + ' and Growmax?',
      scope +
        ' A starting point for this comparison is Growmax ' +
        name +
        ' at US$' +
        monthly +
        ' per month. Confirm the full scope and any additional fees with both providers.',
    ],
  ]
}

export const testsByVendor: Record<string, VendorTest & { questions: [string, string][] }> =
  Object.fromEntries(
    comparisons.map((v) => [
      comparisonPath(v.slug),
      {
        focus: v.focus,
        strength: v.strength,
        growmax: v.growmax,
        steps: v.steps,
        questions: questionsFor(v),
      },
    ]),
  )
