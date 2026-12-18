export const featurePages = [
  {
    path: '/features',
    label: 'All features',
    title: 'B2B ecommerce and sales features | Growmax',
    description:
      'Explore Growmax by business task. Test a quantity break and buyer approval, then search features for sales, dealer ordering, inventory, purchasing and collections.',
  },
  {
    path: '/b2b-pricing',
    label: 'B2B product pricing',
    title: 'B2B product pricing and customer-specific discounts',
    description:
      'Change a product variant, pack quantity, customer tier or eligible account discount. See how Growmax calculates a wholesale selling price before tax.',
  },
  {
    path: '/order-approvals',
    label: 'Order approvals',
    title: 'B2B order approvals for dealers and branch buyers',
    description:
      'Walk through a sample order above a buyer’s limit. See who can review a branch request, what happens on approval and how a decline is handled.',
  },
]
export const priceFAQ = [
  [
    'What is customer-specific pricing in B2B ecommerce?',
    'Customer-specific pricing gives a trade account the terms agreed with the seller. The same product can have a different price for a dealer, a contractor and a standard buyer. Start by checking the exact variant, unit and quantity, then check which account terms apply.',
  ],
  [
    'How does the example reach $783 before tax?',
    'For the 2.5 mm² variant, ten reels qualify for the $90 rate. The $900 line receives a 5% tier discount of $45 and an 8% account offer of $72. Both use the same $900 base. Subtracting the two savings leaves $783 before tax.',
  ],
  [
    'Can different customers pay different prices?',
    'Yes. A variant, pack and quantity establish the starting price. An eligible customer or tier discount changes what an account pays. This example uses discounts on a shared base price. You can also assign a price list to a customer when price lists are enabled.',
  ],
  [
    'How do quantity breaks and discounts work together?',
    'Growmax first checks whether the quantity qualifies for another price. An applicable tier discount can combine with the largest other eligible discount by money saved. Competing offers do not all stack.',
  ],
  [
    'Can different variants have different prices?',
    'Yes. Different sizes or specifications can carry their own selling prices. Check the variant and selling pack before comparing unit costs.',
  ],
  [
    'What if a buyer negotiated an agreed price?',
    'Record the agreed lines on a quotation. When that quotation is converted to an order, Growmax preserves the quoted prices.',
  ],
]
export const approvalFAQ = [
  [
    'How do buyer spending limits work in a dealer portal?',
    'An authorised manager reviews purchases above a configured threshold. In this example a $614.40 basket is $114.40 above the $500 branch limit. The same amount is within the buyer’s $700 personal limit for a purchase without a branch. Buyer approvals are available on Growth and Scale.',
  ],
  [
    'What if stock runs out while the manager is deciding?',
    'In the example, request approval above the branch limit, then change availability before accepting. The stock check fails. Review the quantity or agree another delivery with the buyer before trying again.',
  ],
  [
    'Does a pending request create a sales order?',
    'No. With buyer approval enabled, the request stays pending until a permitted approver accepts and the order checks pass.',
  ],
  [
    'Who can approve a branch order?',
    'An authorised approver with access to the branch can review it. Company-wide approvers have a broader view. The requester cannot approve their own request.',
  ],
  [
    'Does approval lock the original stock and price?',
    'No. Growmax checks the basket again on approval. Review any changes before relying on availability or totals.',
  ],
  [
    'How do seller controls differ from buyer approval?',
    'A buyer’s company sets spending and approval requirements. The seller can also apply its own checks to actions such as sending a quotation, confirming a sales order or issuing a credit note.',
  ],
]
