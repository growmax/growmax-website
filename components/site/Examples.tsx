'use client'
import { useState, useRef } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Search,
  Store,
  Package,
  ClipboardCheck,
  LockKeyhole,
  RefreshCw,
  Minus,
  Plus,
} from 'lucide-react'
import { samplePrice } from '@/lib/site/sample-price'
type Item = [string, string, string, string]
const usd = (n: number) =>
  '$' +
  (n / 100).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
export function PriceExample() {
  const [variant, vary] = useState(0),
    [qty, count] = useState(10),
    [account, choose] = useState(2)
  const { rate, base, tier, offer, total, ordinary } = samplePrice(variant, qty, account)
  return (
    <section className="pricing-lab lab shell" id="pricing">
      <div className="lab-title">
        <h2>Same product. Different price.</h2>
        <p>
          Change the cable size, buyer and quantity. Watch how a volume break and customer discounts affect
          the line total.
        </p>
      </div>
      <div className="price-grid">
        <div className="price-options">
          <div className="price-product">
            <img src="/trade/electrical-distributors.webp" alt="Red cable reel" />
            <div>
              <h3>Twin & earth cable</h3>
              <span>100 m reel · Illustrative USD prices</span>
            </div>
          </div>
          <fieldset>
            <legend>Variant</legend>
            <div className="switch">
              {['2.5 mm²', '4 mm²'].map((name, i) => (
                <button key={name} onClick={() => vary(i)} aria-pressed={variant === i}>
                  {name}
                  <small>{usd(i ? 14000 : 10000)} / reel</small>
                </button>
              ))}
            </div>
          </fieldset>
          <label>
            Customer terms
            <select value={account} onChange={(e) => choose(Number(e.target.value))}>
              <option value={0}>Standard buyer</option>
              <option value={1}>Trade buyer · 5% tier</option>
              <option value={2}>Westbrook · 5% tier + 8% account offer</option>
            </select>
          </label>
          <div className="reels">
            <label htmlFor="reel-count">
              Quantity <b>{qty} reels</b>
            </label>
            <div>
              <button aria-label="Remove one reel" disabled={qty <= 1} onClick={() => count(qty - 1)}>
                <Minus />
              </button>
              <input
                id="reel-count"
                type="range"
                value={qty}
                min={1}
                max={24}
                onChange={(e) => count(+e.target.value)}
              />
              <button aria-label="Add one reel" disabled={qty >= 24} onClick={() => count(qty + 1)}>
                <Plus />
              </button>
            </div>
          </div>
          <button className="cross-break" onClick={() => count(qty >= 10 ? 9 : 10)}>
            {qty >= 10 ? 'Compare with 9 reels' : 'Try the volume price at 10 reels'}
            <ArrowRight />
          </button>
        </div>
        <div className="ticket" aria-live="polite">
          <div>
            <span>Example quotation</span>
            <span>USD</span>
          </div>
          <h3 key={total}>{usd(total)}</h3>
          <p>Line total before tax</p>
          <div className="saving-bar">
            <span style={{ transform: 'scaleX(' + total / ordinary + ')' }} />
          </div>
          <dl>
            <div>
              <dt>Standard price × {qty}</dt>
              <dd>{usd(ordinary)}</dd>
            </div>
            <div>
              <dt>{qty >= 10 ? 'Volume price at 10+' : 'Below the 10-reel break'}</dt>
              <dd>{usd(rate)} / reel</dd>
            </div>
            <div>
              <dt>Starting line amount</dt>
              <dd>{usd(base)}</dd>
            </div>
            <div>
              <dt>{tier ? 'Trade tier · 5%' : 'No tier discount'}</dt>
              <dd>{tier ? '−' + usd(tier) : '—'}</dd>
            </div>
            <div>
              <dt>{account === 2 ? 'Account offer · 8%' : 'Spring offer · 3%'}</dt>
              <dd>−{usd(offer)}</dd>
            </div>
            <div>
              <dt>Total saving</dt>
              <dd>{usd(ordinary - total)}</dd>
            </div>
          </dl>
          {(qty === 9 || qty === 10) && (
            <p className="break-note">
              The 10th reel costs no extra in this example. The lower price applies to every reel.
            </p>
          )}
          <p>
            {account === 2
              ? 'The 8% account offer saves more than the 3% spring offer. Only the larger saving joins the tier discount.'
              : account === 1
                ? 'The tier and eligible spring offer are both calculated on the starting line amount.'
                : 'This buyer qualifies for the spring offer only.'}
          </p>
        </div>
      </div>
    </section>
  )
}
export function ApprovalExample() {
  const [phase, advance] = useState(0),
    [branch, choose] = useState(true),
    [value, total] = useState(61440),
    [stock, ready] = useState(true)
  const limit = branch ? 50000 : 70000
  const over = value > limit
  const result = phase === 2 || (phase === 1 && !over)
  const status =
    phase === 0
      ? over
        ? 'Approval required'
        : 'Within limit'
      : phase === 3
        ? 'Request declined'
        : phase === 4
          ? 'Stock check failed'
          : result
            ? 'Order placed'
            : 'Pending approval'
  const current = phase === 0 ? 0 : result ? 2 : 1
  const stages = [
    ['Buyer', branch ? 'East branch' : 'Individual order'],
    ['Approver', over ? 'Review required' : 'Review skipped'],
    ['Sales order', result ? 'Order placed' : 'No order yet'],
  ]
  const icons = [Store, ClipboardCheck, Package]
  return (
    <section id="approval" className="approval-lab lab shell">
      <div className="lab-title">
        <h2>Who can place this order?</h2>
        <p>
          Try a fictional order with buyer approvals enabled. A branch has a $500 limit. This buyer has a $700
          personal limit when ordering without a branch.
        </p>
      </div>
      <div className="approval-surface">
        <ol className="approval-steps">
          {stages.map(([name, hint], i) => {
            const Icon = icons[i]
            return (
              <li key={name} className={i === current ? 'now' : i < current ? 'passed' : ''}>
                <Icon />
                <div>
                  <strong>{name}</strong>
                  <span>{hint}</span>
                </div>
              </li>
            )
          })}
        </ol>
        <div className="approval-controls">
          <div>
            <label>
              Ordering for
              <select
                value={branch ? 1 : 0}
                onChange={(e) => {
                  choose(!!Number(e.target.value))
                  advance(0)
                  ready(true)
                }}
              >
                <option value={1}>East branch · $500 limit</option>
                <option value={0}>Self · $700 limit</option>
              </select>
            </label>
            <label>
              Basket total
              <select
                value={value}
                onChange={(e) => {
                  total(+e.target.value)
                  advance(0)
                  ready(true)
                }}
              >
                {[40000, 50000, 61440, 82500].map((n) => (
                  <option value={n} key={n}>
                    {usd(n)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="decision" key={status} aria-live="polite">
            <p>
              {result ? <Check /> : <LockKeyhole />}
              {status}
            </p>
            <span>
              {phase === 0
                ? over
                  ? usd(value - limit) +
                    ' above the limit. A different authorised approver needs to review the basket.'
                  : value === limit
                    ? 'Exactly at the limit. No extra approval is required for this amount.'
                    : 'This amount is within the limit. The usual checkout checks still apply.'
                : phase === 3
                  ? 'The buyer can revise the basket. No sales order was created.'
                  : phase === 4
                    ? 'Availability has changed. Resolve the shortage and review the basket again before placing the order.'
                    : result
                      ? 'The example passed stock and price checks. A sales order can now reach the seller.'
                      : 'The saved basket is waiting for a decision. The seller has no order yet.'}
            </span>
            {phase === 0 ? (
              <button className="solid" onClick={() => advance(1)}>
                {over ? 'Request approval' : 'Place sample order'}
                <ArrowRight />
              </button>
            ) : phase === 1 && over ? (
              <>
                <label className="simulate">
                  <input type="checkbox" checked={!stock} onChange={(e) => ready(!e.target.checked)} />
                  Simulate a stock shortage
                </label>
                <div className="pair">
                  <button className="solid" onClick={() => advance(stock ? 2 : 4)}>
                    Approve
                  </button>
                  <button className="outline" onClick={() => advance(3)}>
                    Decline
                  </button>
                </div>
              </>
            ) : (
              <button
                className="outline"
                onClick={() => {
                  advance(0)
                  ready(true)
                }}
              >
                <RefreshCw /> Try again
              </button>
            )}
          </div>
        </div>
        <small>Interactive example only. No order is saved.</small>
      </div>
    </section>
  )
}
export function FeatureList({ rows }: { rows: Item[] }) {
  const results = useRef<HTMLDivElement>(null)
  const [q, search] = useState(''),
    [group, set] = useState('All features')
  const groups = ['All features', ...Array.from(new Set(rows.map((r) => r[0])))]
  const searchText = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
  const aliases: Record<string, string> = {
    'Customer-specific pricing through discounts': 'per account customer price pricing dealer rates',
    'Variant and pack pricing': 'variants with differential pricing differential rates packs',
    'Quantity-based pricing':
      'volume pricing qty based pricing bulk discounts wholesale price quantity pricing quantity breaks',
    'Product variants': 'variants with differential pricing size colour product options',
    'Quote release controls': 'approval process approvals workflow',
    'Order confirmation rules': 'approval process approve order workflow',
    'Send for owner approval': 'approval process approvals manager approval limit',
  }
  const terms = searchText(q).split(/\s+/)
  const filtered = rows.filter((row) =>
    terms.every((t) => searchText(row.slice(0, 3).join(' ') + ' ' + (aliases[row[1]] || '')).includes(t)),
  )
  const list = group === 'All features' ? filtered : filtered.filter((row) => row[0] === group)
  return (
    <section className="shell directory-features" id="directory">
      <div className="directory-heading">
        <h2>Find a capability</h2>
        <p>
          Availability depends on the plan, permissions and configuration. The walkthroughs use sample
          numbers.
        </p>
      </div>
      <div className="find-row">
        <label>
          <Search />
          <input
            value={q}
            onChange={(e) => {
              search(e.target.value)
              set('All features')
            }}
            placeholder="Search by feature, product or task"
            type="search"
            aria-label="Search all features"
          />
        </label>
        <span aria-live="polite">
          {list.length} of {rows.length}
        </span>
      </div>
      <div className="browse">
        <div role="group" aria-label="Feature categories" className="categories">
          {groups.map((g) => {
            const count = g === 'All features' ? filtered.length : filtered.filter((r) => r[0] === g).length
            return (
              <button
                key={g}
                onClick={() => {
                  set(g)
                  // Wait for React to replace the rows, particularly when the new list is shorter.
                  requestAnimationFrame(() =>
                    results.current?.scrollIntoView({
                      block: 'start',
                      behavior: 'instant',
                    }),
                  )
                }}
                aria-pressed={group === g}
                disabled={!count && g !== 'All features'}
              >
                {g === 'Pricing' ? 'Product pricing' : g}
                <span>{count}</span>
              </button>
            )
          })}
        </div>
        <div ref={results} className="cap-list">
          {groups.slice(1).map((g) => {
            const items = list.filter((r) => r[0] === g)
            return items.length ? (
              <section key={g}>
                <h3>{g === 'Pricing' ? 'Product pricing' : g}</h3>
                {items.map(([, title, body, path]) => (
                  <details key={title}>
                    <summary>
                      {title}
                      <Plus />
                    </summary>
                    <p>{body}</p>
                    <a
                      href={
                        g === 'Pricing'
                          ? '/b2b-pricing#pricing'
                          : g === 'Approvals'
                            ? '/order-approvals#approval'
                            : path
                      }
                    >
                      Explore this workflow <ArrowUpRight />
                    </a>
                  </details>
                ))}
              </section>
            ) : null
          })}
          {!list.length && (
            <div className="clear">
              <p>No results for “{q}”. Try a product name or a shorter search.</p>
              <button
                className="outline"
                onClick={() => {
                  search('')
                  set('All features')
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
