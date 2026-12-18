import { ArrowRight } from 'lucide-react'
import { PriceExample, ApprovalExample, FeatureList } from './Examples'
import { Related, Crumb, End, FAQ } from './Shared'
import { Schema, type PageInfo } from '@/lib/site/seo'
import { approvalFAQ, priceFAQ } from '@/content/featurePages'
import { Records } from './Records'
import { showWorkspace } from '@/lib/site/workflow'
import { features } from '@/content/features'
export function FeaturePage({ page }: { page: PageInfo }) {
  const all = page.path === '/features',
    prices = page.path === '/b2b-pricing'
  const faqs = all
    ? [
        priceFAQ[0],
        approvalFAQ[0],
        [
          'Are all capabilities available on every plan?',
          'Minori is available across plans. Staff limits, warehouse counts, purchasing, integrations and other features depend on the subscription and configuration. See the pricing page for plan details.',
        ],
      ]
    : prices
      ? priceFAQ
      : approvalFAQ
  const intro = all
    ? 'Find a feature by task. Try customer-specific pricing, trace a dealer approval or explore the steps from an uploaded RFQ to a paid invoice.'
    : prices
      ? 'A buyer changes the size and asks for ten reels instead of nine. See how product, volume and account terms change the price.'
      : 'Give a branch buyer a spending limit and a manager the authority to review larger purchases. Test a basket below the limit, a decline and a stock shortage.'
  return (
    <>
      <Schema
        page={page}
        parent={all ? undefined : '/features'}
        faqs={faqs}
        extra={
          all
            ? [
                {
                  '@type': 'ItemList',
                  name: 'Growmax capabilities',
                  numberOfItems: features.length,
                  itemListElement: features.map(([, name], i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name,
                  })),
                },
              ]
            : []
        }
      />
      <section className="shell showcase">
        <Crumb parent={all ? undefined : '/features'} label={page.label!} />
        <h1>{all ? 'Explore Growmax.' : prices ? 'B2B product pricing.' : 'Order approvals.'}</h1>
        <p>{intro}</p>
        <div className="pair">
          {all ? (
            <>
              <a className="solid" href="#directory">
                Browse all {features.length} features <ArrowRight />
              </a>
              <a className="outline" href="#pricing">
                Try product pricing
              </a>
              <a href="#approval" className="outline">
                Try an approval
              </a>
            </>
          ) : (
            <>
              <a className="solid" href={prices ? '#pricing' : '#approval'}>
                Try the example <ArrowRight />
              </a>
              <a className="outline" href={prices ? '/demo?workflow=quote' : '/demo?workflow=customer'}>
                Book a demo
              </a>
            </>
          )}
        </div>
      </section>
      {all && showWorkspace && <Records />}
      {(all || prices) && <PriceExample />}
      {!all && prices && (
        <section className="shell check-links">
          <a href="/quote-management">
            Negotiated quotations
            <ArrowRight />
          </a>
          <a href="/order-approvals#approval">
            Approval controls
            <ArrowRight />
          </a>
          <a href="/pricing">
            Subscription pricing
            <ArrowRight />
          </a>
        </section>
      )}
      {(all || !prices) && <ApprovalExample />}
      {all && <FeatureList rows={features} />}
      {!all && (
        <section className="shell guide-brief">
          <div>
            <span className="kicker">Setup guide</span>
            <h2>
              {prices
                ? 'Where should a new price break take effect?'
                : 'Who can approve the first branch purchase?'}
            </h2>
            <p>
              {prices
                ? 'Choose a variant and selling pack. Enter the threshold and compare orders one unit below, exactly at and one unit above the break. Repeat with an account that has a negotiated discount, then compare the quote with the buyer’s basket.'
                : 'Assign a buyer and a separate approver to the test branch. Give the buyer a spending limit. Submit a larger basket, switch to the approver and review the order before releasing it. Verify the seller sees the confirmed order only once.'}
            </p>
          </div>
          <div className="guide-actions">
            {prices ? (
              <a href="/docs/catalog/set-prices-and-quantity-tiers/">
                Set quantity tiers <ArrowRight />
              </a>
            ) : (
              <a href="/docs/customer-portal/buyer-accounts-teams-and-approvals/">
                Set up buyer approvals <ArrowRight />
              </a>
            )}
            <a href={prices ? '/b2b-ecommerce' : '/dealer-portal-software'}>
              {prices ? 'Explore B2B ecommerce' : 'Explore dealer ordering'} <ArrowRight />
            </a>
          </div>
        </section>
      )}
      <FAQ questions={faqs} />
      <Related
        paths={
          all
            ? ['/b2b-pricing', '/order-approvals', '/ai-quoting', '/sap-integration']
            : ['/features', '/dealer-portal-software', '/quote-management']
        }
      />
      <End title="See your own" accent="workflow." />
    </>
  )
}
