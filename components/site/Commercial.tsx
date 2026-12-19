import { ArrowUpRight, ArrowRight, FileText, Check, ArrowDown, ChevronRight } from 'lucide-react'
import { trade } from '@/content/trade'
import type { Story } from '@/content/types'
import { Mark } from './Mark'
import { Crumb } from './Shared'
import { TopicSignup } from './Signup'
import { signupIntent } from '@/lib/site/intent'
import { Basket, Measure, TaskChooser } from './Explore'
import { MinoriFilm } from './MinoriFilm'
const scenes: Record<string, [string, string, string]> = {
  '/sales-rep-app': [
    '/journal/34140532-c2d7-4112-8ec3-cb15e847ffc2.jpg',
    'At the next stop',
    'Review the account, record the visit and take the order.',
  ],
  '/b2b-ecommerce-for-manufacturers': [
    '/factory-floor.jpg',
    'Customer story',
    'See how a manufacturer sells spares with SAP ECC.',
  ],
  '/revenue-platform': [
    '/journal/595c3bfd-837d-4957-92b9-cbe3819e956b.jpg',
    'Beyond order entry',
    'Follow the sale from an enquiry to a partial payment.',
  ],
}
export function SapBanner() {
  return (
    <section className="shell ecc-call">
      <div>
        <div className="eyebrow">SAP integration for B2B commerce</div>
        <h2>Keep SAP at the centre of your dealer network.</h2>
        <p>
          Schwing Stetter connected its spare parts portal to SAP ECC. See how an enquiry moves from a
          material number to a stock check and an order.
        </p>
        <a className="solid" href="/sap-integration">
          Explore SAP integration <ArrowRight />
        </a>
      </div>
      <a href="/customers#schwing-stetter" className="case-photo">
        <img src="/warehouse.jpg" alt="Industrial storage and parts handling" loading="lazy" />
        <span>
          Schwing Stetter <ArrowUpRight />
        </span>
      </a>
    </section>
  )
}
export function CommercialHero({
  p,
  parent,
  href,
  cta,
  example,
}: {
  example: string[]
  p: Story
  parent?: string
  href: string
  cta: string
}) {
  const item = trade[p.path]
  const isAI = p.path.startsWith('/ai-teammates/') || p.path.startsWith('/minori-ai/')
  const isQuote = ['/ai-quoting', '/quote-management'].includes(p.path)
  const isMeasure = [
    '/invoicing-and-collections',
    '/order-management',
    '/inventory-management',
    '/purchase-order-management',
  ].includes(p.path)
  const scene = scenes[p.path]
  const { plan } = signupIntent(p.path)
  const body = (
    <div className="folio-copy">
      <Crumb parent={parent} label={p.label} />
      <div className="eyebrow">
        {isAI && <Mark />}
        {p.kicker}
      </div>
      <h1>
        {p.headline} <em>{p.accent}</em>
      </h1>
      <p className="lead">{p.lead}</p>
      <div className="pair">
        <TopicSignup place="product_hero" plan={plan.name} />
        <a className="outline" href={item ? '#request' : isQuote || isAI ? href : example[0]}>
          {item ? 'See a sample order' : isQuote || isAI ? cta : example[1]}
        </a>
      </div>
    </div>
  )
  if (scene)
    return (
      <section className="photo-lead">
        <img alt="" fetchPriority="high" src={scene[0]} />
        <div className="shell">
          {body}
          <a
            className="photo-note"
            href={
              p.path === '/sales-rep-app'
                ? '/sales-order-booking-app'
                : p.path === '/revenue-platform'
                  ? '#sale-example'
                  : '/customers#schwing-stetter'
            }
          >
            <span>
              {scene[1]}
              <ArrowUpRight />
            </span>
            <strong>{scene[2]}</strong>
          </a>
        </div>
      </section>
    )
  if (item)
    return (
      <section className={'shell industry-lead sector-tone ' + p.path.split('/').pop()}>
        {body}
        <figure>
          <img fetchPriority="high" src={p.path.replace('/industries/', '/trade/') + '.webp'} alt="" />
          <figcaption>{item.terms.slice(0, 2).join(' / ')}</figcaption>
        </figure>
      </section>
    )
  if (p.path === '/minori-ai')
    return <MinoriFilm product={{ headline: p.headline, accent: p.accent, lead: p.lead, href, cta }} />
  if (isQuote)
    return (
      <section className="shell folio quote-hero">
        {body}
        <div className="paper-stage">
          <div className="paper-list">
            <div>
              <FileText /> Enquiry <small>Ridgeline</small>
            </div>
            {[
              ['Cable · 100 m reels', '4'],
              ['32 amp breakers', '16'],
              ['Junction boxes', '12'],
            ].map(([a, b]) => (
              <p key={a}>
                {a}
                <b>{b}</b>
              </p>
            ))}
            <ArrowDown />
          </div>
          <a href={href}>
            <div>
              <Mark />
              Sample quotation
            </div>
            <strong>$614.40</strong>
            <small>
              Three lines for review <ArrowRight />
            </small>
          </a>
        </div>
      </section>
    )
  return (
    <section className={'shell folio ' + (isMeasure ? 'analytical' : isAI ? 'intelligence' : 'order-demo')}>
      {body}
      {isAI ? (
        <TaskChooser path={p.path} />
      ) : isMeasure ? (
        <Measure path={p.path} />
      ) : (
        <Basket path={p.path} />
      )}
    </section>
  )
}
export function OrderPad({ p }: { p: Story }) {
  const s = trade[p.path]
  return (
    <section id="request" className="shell request">
      <div>
        <p>Fictional buyer enquiry</p>
        <blockquote>“{s.request}”</blockquote>
        <span>{s.buyer}</span>
      </div>
      <div className="request-items">
        {s.items.map(([product, qty, check]) => (
          <div key={product + check}>
            <div>
              <b>{product}</b>
              <small>{check}</small>
            </div>
            <span>{qty}</span>
          </div>
        ))}
        <details>
          <summary>
            {s.check}
            <ChevronRight />
          </summary>
          <p>{s.decision}</p>
        </details>
      </div>
    </section>
  )
}
export function CapabilityLinks({ pricing, approval }: { pricing: boolean; approval: boolean }) {
  const options = [
    ['Variants and volume pricing', pricing ? '#pricing' : '/b2b-pricing#pricing'],
    ['Buyer approvals', approval ? '#approval' : '/order-approvals#approval'],
    ['All Growmax features', '/features#directory'],
  ]
  return (
    <div className="shell check-links">
      {options.map(([title, url]) => (
        <a key={url} href={url}>
          <Check />
          {title}
          <ArrowUpRight />
        </a>
      ))}
    </div>
  )
}
