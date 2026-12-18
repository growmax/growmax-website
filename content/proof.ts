export const proofPages = [
  {
    path: '/customers',
    label: 'Customers',
    title: 'Growmax customer stories | Siemens, Schwing Stetter and OBO',
    description:
      'See how Siemens, Schwing Stetter and OBO Bettermann use Growmax for partner commerce, spare parts quotes, SAP integration and dealer ordering.',
  },
  {
    path: '/sap-integration',
    label: 'SAP integration',
    title: 'SAP integration for B2B ecommerce and dealer portals | Growmax',
    description:
      'See how to connect a Growmax dealer portal to SAP ECC or S/4HANA for pricing, stock and sales orders. Explore a spare parts example and plan your integration.',
  },
]
export const customerFacts = [
  [
    'Siemens',
    'Growmax connects more than 300 partners with a network of over 100,000 customers across India, Indonesia, Vietnam and Thailand.',
  ],
  [
    'Schwing Stetter',
    'A spare parts portal connected to SAP ECC helped service engineers quote in the field across 50 branches.',
  ],
  [
    'OBO Bettermann',
    'Electrical distributors and dealers use a partner portal to approve quotations, place orders and check progress.',
  ],
]
export const sapFaqs = [
  [
    'How should we compare Corevist, SAP Commerce Cloud and Growmax?',
    'Start with the order your dealer places most often. For Corevist, ask how the portal reads SAP prices and order status. For SAP Commerce Cloud, map the storefront and integration work. For Growmax, ask a rep to quote a spare part and follow the accepted lines into SAP. Compare the SAP document and the dealer’s view in each test.',
  ],
  [
    'How can we compare Corevist and Sana Commerce for a dealer portal?',
    'Give both teams one sold-to account with two ship-to locations, a material number and a requested delivery date. Ask where the available quantity, credit decision and delivery promise come from. Then change one line and compare the SAP acknowledgement and the time needed to correct the order.',
  ],
  [
    'Can we keep our existing SAP system?',
    'Yes. In a Growmax integration, SAP can remain the system of record for customers, materials and sales orders. Dealers and sales reps work in Growmax. Your team decides which data each user can see and which actions require approval.',
  ],
  [
    'How does Growmax connect to SAP ECC or SAP S/4HANA?',
    'Growmax has used the SAP Java Connector (JCo) for two-way remote function calls (RFCs). The right connection depends on your SAP edition, hosting and available interfaces. We review those with your SAP team before agreeing the scope for ECC or S/4HANA.',
  ],
  [
    'Can we check stock and prices before a dealer submits an order?',
    'Yes, when the integration includes those checks. A portal can request a price for the selected quantity and check availability at the supplying plant. Agree when to refresh the numbers and what to show a buyer if SAP is unavailable.',
  ],
  [
    'Does every Growmax subscription include an SAP connection?',
    'SAP projects are scoped separately. Bring your SAP version, a sample dealer order and the checks that must pass before it can be booked. We can then identify the interfaces, testing and implementation work to include in your quote.',
  ],
]
export const sapSteps = [
  {
    label: 'Enquiry',
    title: 'Identify the part',
    from: 'SAP',
    to: 'Growmax',
    data: [
      ['Material', 'SP-128'],
      ['Description', 'Seal kit'],
      ['Ordering unit', 'Each'],
    ],
    note: 'A dealer asks for six seal kits. Match the part to the SAP material and confirm the unit before quoting.',
  },
  {
    label: 'Quote',
    title: 'Check availability',
    from: 'SAP',
    to: 'Growmax',
    data: [
      ['Requested', '6 kits'],
      ['Available at plant', '4 kits'],
      ['Needs a date', '2 kits'],
    ],
    note: 'The plant can supply four today. The rep asks whether the dealer wants a split delivery or would prefer to wait.',
  },
  {
    label: 'Order',
    title: 'Book the agreed quantity',
    from: 'Growmax',
    to: 'SAP',
    data: [
      ['Buyer reference', 'PO-1842'],
      ['Confirmed', '4 kits'],
      ['SAP order', '510324'],
    ],
    note: 'The dealer accepts four kits now. The team submits only those lines and keeps the SAP order number for tracking.',
  },
]
