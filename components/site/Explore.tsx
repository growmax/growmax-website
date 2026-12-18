'use client'
import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  MoveRight,
  Search,
  Minus,
  Plus,
  FileText,
  ShoppingBag,
  PackageCheck,
  Receipt,
  Wallet,
  ArrowDownToLine,
} from 'lucide-react'
import { Mark } from './Mark'
import { workflow } from '@/lib/site/workflow'
type Entry = { path: string; label: string; description: string; terms: string[] }
export function IndustryDirectory({ entries }: { entries: Entry[] }) {
  const [q, set] = useState('')
  const filtered = entries.filter((e) =>
    [e.label, e.description, ...e.terms].join(' ').toLowerCase().includes(q.trim().toLowerCase()),
  )
  return (
    <section className="shell trade-library">
      <div className="find-row">
        <label>
          <Search />
          <input
            type="search"
            aria-label="Search industries"
            placeholder="Search by trade or product"
            value={q}
            onChange={(e) => set(e.target.value)}
          />
        </label>
        <span aria-live="polite">{filtered.length} industries</span>
      </div>
      <div className="trade-list">
        {filtered.map((e) => (
          <a key={e.path} href={e.path}>
            <div className="trade-thumb">
              <img alt="" loading="lazy" src={e.path.replace('/industries/', '/trade/') + '.webp'} />
            </div>
            <h2>
              {e.label}
              <ArrowUpRight />
            </h2>
            <p>{e.description}</p>
          </a>
        ))}
      </div>
      {!filtered.length && (
        <div className="clear">
          <p>Try another product or browse the full range.</p>
          <button onClick={() => set('')} className="outline">
            All industries
          </button>
        </div>
      )}
    </section>
  )
}
type Card = { path: string; label: string; topic: string; focus: string }
export function CompareIndex({ entries }: { entries: Card[] }) {
  const [focus, set] = useState('All')
  const filters = ['All', 'AI sales', 'Field sales', 'B2B commerce', 'ERP & operations']
  const shown = entries.filter((e) => focus === 'All' || e.focus === focus)
  return (
    <section className="shell shortlist">
      <div className="filter-bar" role="group" aria-label="Compare by focus">
        {filters.map((f) => (
          <button type="button" key={f} aria-pressed={focus === f} onClick={() => set(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="compare-index">
        {shown.map((e) => (
          <a key={e.path} href={e.path}>
            <div>
              <span>{e.focus}</span>
              <h2>{e.label}</h2>
              <p>{e.topic}</p>
            </div>
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  )
}
export function Assessment({ label, steps }: { label: string; steps: string[] }) {
  const [marks, rate] = useState<Record<string, string>>({})
  const platforms = ['Growmax', label]
  const choices = ['Untried', 'Works', 'Needs setup', 'Gap']
  const csv = [
    ['Task', ...platforms],
    ...steps.map((s, i) => [s, ...platforms.map((_, j) => marks[i + '-' + j] || 'Untried')]),
  ]
    .map((row) => row.map((v) => '"' + v.replaceAll('"', '""') + '"').join(','))
    .join('\r\n')
  return (
    <div className="shell evaluation">
      <div className="score-intro">
        <h2>Bring this to both demos.</h2>
        <p>Mark what you see. Your notes stay in this tab. Download a copy to discuss with your team.</p>
        <a
          className="outline"
          download="growmax-evaluation.csv"
          href={'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)}
        >
          <ArrowDownToLine />
          Save comparison
        </a>
      </div>
      <div className="score-sheet">
        {steps.map((s, i) => (
          <div key={s}>
            <h3>
              {i + 1}. {s}
            </h3>
            <div>
              {platforms.map((p, j) => (
                <label key={p}>
                  {p}
                  <select
                    value={marks[i + '-' + j] || 'Untried'}
                    onChange={(e) => rate({ ...marks, [i + '-' + j]: e.target.value })}
                    aria-label={p + ' test ' + (i + 1)}
                  >
                    {choices.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
const stages = [
  [
    'Quote',
    'Agree on the right items',
    'The buyer asks for cable, breakers and weatherproof junction boxes. Minori proposes products for review. Growmax prices the three lines.',
    'Quoted',
    '$614.40',
    '/ai-quoting',
    'Try AI quoting',
  ],
  [
    'Order',
    'Keep the agreed price',
    'When the buyer accepts, the rep converts the quotation to an order. Review availability before agreeing to the requested delivery.',
    'Ordered',
    '3 lines',
    '/order-management',
    'Follow an order',
  ],
  [
    'Deliver',
    'Ship what’s available',
    'The buyer takes the cable and boxes today. Keep the breakers on the order for a second delivery and check the incoming shipment.',
    'Still to ship',
    '16 breakers',
    '/inventory-management',
    'Check stock',
  ],
  [
    'Invoice',
    'Reconcile both deliveries',
    'Once both shipments are complete, check the quantities on the invoice against the goods supplied. The buyer now owes $614.40.',
    'Invoiced',
    '$614.40',
    '/invoicing-and-collections',
    'Explore invoicing',
  ],
  [
    'Collect',
    'Know what’s left to collect',
    'Apply the first $400 payment. Your rep can see the remaining balance before visiting the buyer again.',
    'Outstanding',
    '$214.40',
    '/invoicing-and-collections',
    'See collections',
  ],
]
const icons = [FileText, ShoppingBag, PackageCheck, Receipt, Wallet]
export function Cycle({ start = 0 }: { start?: number }) {
  const [index, move] = useState(start)
  const row = stages[index],
    Icon = icons[index]
  return (
    <section className="flow-demo" aria-label="Sample order from quote to collection">
      <div className="shell">
        <header>
          <h2>Follow one sale.</h2>
          <p>
            Ridgeline Construction Group
            <br />
            Illustrative order in USD
          </p>
        </header>
        <div className="track" role="group" aria-label="Order stages">
          {stages.map((s, i) => {
            const Item = icons[i]
            return (
              <button key={s[0]} onClick={() => move(i)} aria-pressed={i === index}>
                <Item />
                <span>{s[0]}</span>
              </button>
            )
          })}
        </div>
        <div className="flow-content" key={index} aria-live="polite">
          <div>
            <h3>{row[1]}</h3>
            <p>{row[2]}</p>
            <a href={row[5]}>
              {row[6]}
              <ArrowRight />
            </a>
          </div>
          <aside>
            <div>
              <Icon />
              {row[3]}
            </div>
            <strong>{row[4]}</strong>
            <button
              aria-label={index === 4 ? 'Restart example' : 'Next stage'}
              onClick={() => move((index + 1) % 5)}
            >
              {index === 4 ? 'Start again' : stages[index + 1][0]} <ArrowRight />
            </button>
          </aside>
        </div>
      </div>
    </section>
  )
}
const sectors = [
  ['Industrial manufacturing', 'industrial-manufacturing', 'From a bearing kit to a project bid'],
  ['Food & beverage', 'food-beverage', 'Take a top-up order between visits'],
  ['Electrical supplies', 'electrical-distributors', 'Quote a contractor’s parts list'],
  ['Safety & PPE', 'safety-ppe', 'Check sizes and selling units'],
  ['Pumps & valves', 'pump-valve', 'Resolve a missing part suffix'],
]
export function SectorSwitch() {
  const [i, choose] = useState(0)
  const current = sectors[i]
  return (
    <section className="shell sectors">
      <div>
        <h2 className="big">What’s in your catalogue?</h2>
        <div className="sector-choices">
          {sectors.map(([name], j) => (
            <button
              key={name}
              aria-pressed={i === j}
              onClick={() => choose(j)}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') choose(j)
              }}
            >
              {name}
              <ChevronRight />
            </button>
          ))}
        </div>
        <a className="read-all" href="/industries">
          Explore all 12 industries <ArrowUpRight />
        </a>
      </div>
      <a className="sector-shot" href={'/industries/' + current[1]}>
        <img key={i} src={'/trade/' + current[1] + '.webp'} alt="" loading="lazy" />
        <strong>
          {current[2]} <ArrowUpRight />
        </strong>
      </a>
    </section>
  )
}
const baskets: Record<string, [string, string, string, number, number, string]> = {
  '/b2b-ecommerce': ['Quick order', 'Sparkling water', 'food-beverage', 24, 3, 'cases'],
  '/customer-app': ['Buy again', 'Citrus soda', 'food-beverage', 12, 4, 'cases'],
  '/dealer-portal-software': ['Buyer approval', 'Valve service kit', 'pump-valve', 4, 6, 'boxes'],
  '/solutions/spare-parts-ecommerce': [
    'Spare parts list',
    'Replacement oil filter',
    'automotive-aftermarket',
    6,
    3,
    'boxes',
  ],
  '/sales-order-booking-app': ['Outlet restock', 'Sparkling water', 'food-beverage', 24, 2, 'cases'],
  '/b2b-ecommerce-for-distributors': [
    'Branch order',
    'Zinc fasteners',
    'industrial-fasteners',
    50,
    20,
    'boxes',
  ],
  '/revenue-platform/partner-commerce': ['Dealer order', 'PPE replenishment', 'safety-ppe', 12, 2, 'cases'],
}
export function Basket({ path }: { path: string }) {
  const [title, item, photo, pack, start, unit] = baskets[path] || baskets['/b2b-ecommerce']
  const [qty, set] = useState(start)
  const dealer = path === '/dealer-portal-software'
  return (
    <div className={'basket ' + photo}>
      <header>
        {title}
        <span>Sample order</span>
      </header>
      <div className="tray">
        <img src={'/trade/' + photo + '.webp'} alt="" />
        <span>
          {pack} per {unit === 'cases' ? 'case' : 'box'}
        </span>
      </div>
      <div className="counter">
        <div>
          <b>{item}</b>
          <small aria-live="polite">
            {qty} {qty === 1 ? (unit === 'boxes' ? 'box' : 'case') : unit} · {qty * pack} units
          </small>
        </div>
        <div>
          <button aria-label="Decrease quantity" onClick={() => set(qty - 1)} disabled={qty <= 1}>
            <Minus />
          </button>
          <strong>{qty}</strong>
          <button aria-label="Increase quantity" onClick={() => set(qty + 1)} disabled={qty >= 99}>
            <Plus />
          </button>
        </div>
      </div>
      {dealer && (
        <p className="trade-tip">
          At $100 per box, this order totals ${(qty * 100).toLocaleString('en-US')}.{' '}
          {qty * 100 > 500 ? 'Above the $500 limit. Manager review needed.' : 'Within the $500 buyer limit.'}
        </p>
      )}
    </div>
  )
}
const signals: Record<
  string,
  { label: string; unit: string; figures: [string, number][]; summary: (n: number) => string; extra: string }
> = {
  '/inventory-management': {
    label: 'Available to promise',
    unit: 'reels',
    figures: [
      ['On hand', 42],
      ['Reserved', 24],
      ['Available', 18],
    ],
    summary: (n) => (n > 18 ? n - 18 + ' more reels needed' : 'Enough free stock'),
    extra: 'Stock check',
  },
  '/purchase-order-management': {
    label: 'Supplier receipt',
    unit: 'seals',
    figures: [
      ['Ordered', 42],
      ['Received', 24],
      ['Outstanding', 18],
    ],
    summary: (n) => (n > 18 ? 'Check the delivery note' : 18 - n + ' seals still to receive'),
    extra: 'Next delivery',
  },
  '/order-management': {
    label: 'Partial delivery',
    unit: 'breakers',
    figures: [
      ['Ordered', 42],
      ['Delivered', 24],
      ['Open', 18],
    ],
    summary: (n) => (n > 18 ? 'Only 18 are outstanding' : 18 - n + ' to deliver later'),
    extra: 'Ship now',
  },
  '/invoicing-and-collections': {
    label: 'Invoice balance',
    unit: 'USD',
    figures: [
      ['Invoiced', 614.4],
      ['Paid', 400],
      ['Unpaid', 214.4],
    ],
    summary: (n) => '$' + (214.4 - n).toFixed(2) + ' outstanding',
    extra: 'Next payment',
  },
}
export function Measure({ path }: { path: string }) {
  const { label, unit, figures, summary, extra } = signals[path]
  const [v, change] = useState(unit === 'USD' ? 100 : 12)
  return (
    <div className="measure">
      <header>
        {label}
        <small>Example in {unit}</small>
      </header>
      {figures.map(([item, n]) => (
        <div key={item}>
          <span>{item}</span>
          <div>
            <b style={{ width: (n / figures[0][1]) * 100 + '%' }} />
          </div>
          <strong>{unit === 'USD' ? '$' + n.toFixed(2) : n}</strong>
        </div>
      ))}
      <label>
        {extra}
        <b>
          {v} {unit}
        </b>
        <input
          aria-label={extra}
          type="range"
          min={0}
          max={unit === 'USD' ? 214 : path === '/inventory-management' ? 42 : 18}
          value={v}
          onChange={(e) => change(Number(e.target.value))}
        />
      </label>
      <p aria-live="polite">{summary(v)}</p>
    </div>
  )
}
const tasks: Record<string, string[][]> = {
  '/ai-teammates/sales': [
    [
      'Which regular buyers are overdue?',
      'reorder',
      'Review their usual reorder interval and the last purchase.',
    ],
    ['Which quotes need a call?', 'attention', 'Check the quote reference and age with your sales team.'],
  ],
  '/ai-teammates/marketing': [
    ['Who hasn’t ordered in 60 days?', 'quiet', 'Review inactive buyers before planning a return offer.'],
    [
      'Which buyers are due to reorder?',
      'reorder',
      'Compare buying cycles before choosing a campaign audience.',
    ],
  ],
  '/ai-teammates/operations': [
    ['Will incoming stock be enough?', 'supply', 'Check open purchase orders against what the team needs.'],
    ['Where is cable available today?', 'stock', 'Compare on-hand stock and reservations by warehouse.'],
  ],
  '/minori-ai/commerce-agents': [
    ['Review quiet accounts', 'quiet', 'Try the underlying check before choosing a recurring schedule.'],
    ['Monitor open quotes', 'attention', 'Check the results before deciding who should receive a reminder.'],
  ],
  '/minori-ai/connect': [
    [
      'Ask about open quotes',
      'attention',
      'Try a question in Minori. A connected assistant needs its own authorisation.',
    ],
    ['Check inventory', 'stock', 'The product record and warehouse determine what you can promise.'],
  ],
  '/minori-ai/how-it-works': [
    ['Check an availability promise', 'stock', 'Read the source stock figures before committing.'],
    ['Inspect a purchase', 'supply', 'Confirm open quantities with the buyer.'],
  ],
}
export function TaskChooser({ path }: { path: string }) {
  const [i, select] = useState(0)
  const options = tasks[path],
    t = options[i]
  return (
    <div className="ask-panel">
      <div>
        {path === '/ai-teammates/sales' || path === '/ai-teammates/marketing' ? (
          <img className="minori-portrait" alt="" width="58" height="58" src="/minori/desk.webp" />
        ) : (
          <Mark />
        )}{' '}
        Minori <span>Choose a question</span>
      </div>
      <div className="question-options">
        {options.map((a, j) => (
          <button key={j} aria-pressed={j === i} onClick={() => select(j)}>
            {a[0]}
            <CheckCircle2 />
          </button>
        ))}
      </div>
      <p>{t[2]}</p>
      <a href={workflow(t[1])}>
        Open in Minori <MoveRight />
      </a>
    </div>
  )
}
