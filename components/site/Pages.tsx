import { features } from '@/content/features'
import BuyerEvidence from './BuyerEvidence'
import { trade } from '@/content/trade'
import { selling } from '@/content/selling'
import { buyerGuides, demoTask } from '@/content/buyer-guides'
import { testsByVendor } from '@/content/comparisons'
import { CommercialHero, OrderPad, SapBanner, CapabilityLinks } from './Commercial'
import { Cycle, CompareIndex, IndustryDirectory, Assessment } from './Explore'
import { CustomerStrip } from './Proof'
import { ArrowRight, ArrowUpRight, ChevronRight, Plus } from 'lucide-react'
import { hubQuestions, info } from '@/content/pages'
import { vendors } from '@/content/comparisons'
import { industries } from '@/content/industries'
import { ai } from '@/content/ai'
import { commerce } from '@/content/commerce'
import type { Story } from '@/content/types'
import { Schema } from '@/lib/site/seo'
import { FAQ, Art, End, Related, Intro, Action, Crumb } from './Shared'
import { Workspace } from './Workspace'
import { Walkthrough, type StoryKey } from './Walkthrough'

const walkthroughs: Record<string, StoryKey> = {
  '/minori-ai': 'enquiry',
  '/ai-quoting': 'enquiry',
  '/quote-management': 'enquiry',
  '/minori-ai/how-it-works': 'enquiry',
  '/revenue-platform': 'enquiry',
  '/minori-ai/commerce-agents': 'reorder',
  '/ai-teammates/sales': 'reorder',
  '/ai-teammates/marketing': 'reorder',
  '/sales-rep-app': 'reorder',
  '/ai-teammates/operations': 'supply',
  '/inventory-management': 'supply',
  '/purchase-order-management': 'supply',
  '/minori-ai/connect': 'supply',
  '/b2b-ecommerce': 'basket',
  '/customer-app': 'basket',
  '/dealer-portal-software': 'basket',
}
import { PriceExample, ApprovalExample } from './Examples'
import { Records } from './Records'

// Keep each example on the buying journey it illustrates. The sample records
// use the isolated application. Keep the HTML walkthrough available on preview builds.
const productPricing = new Set([
  '/b2b-ecommerce',
  '/sales-rep-app',
  '/quote-management',
  '/sales-order-booking-app',
  '/b2b-ecommerce-for-distributors',
  '/b2b-ecommerce-for-manufacturers',
  '/solutions/spare-parts-ecommerce',
  '/industries/electrical-distributors',
  '/dealer-portal-software',
])
const buyerReview = new Set([
  '/customer-app',
  '/order-management',
  '/dealer-portal-software',
  '/revenue-platform/partner-commerce',
  '/b2b-ecommerce',
  '/minori-ai/how-it-works',
])
const stages: Record<string, number> = {
  '/order-management': 1,
  '/invoicing-and-collections': 4,
  '/inventory-management': 2,
  '/revenue-platform': 0,
  '/quote-management': 0,
  '/ai-quoting': 0,
}

import { articles, articleTopic } from '@/lib/site/articles'
import { Signup, TopicSignup } from './Signup'
import { signupIntent } from '@/lib/site/intent'
import { workflow, showWorkspace } from '@/lib/site/workflow'
const actions: Record<string, string[]> = {
  '/invoicing-and-collections': ['payment', 'Track a payment'],
  '/sales-order-booking-app': ['order', 'See a booked order'],
  '/b2b-ecommerce-for-distributors': ['order', 'See an order'],
  '/b2b-ecommerce-for-manufacturers': ['customer', 'Review a dealer account'],
  '/revenue-platform/partner-commerce': ['customer', 'See a dealer account'],
  '/revenue-platform': ['overview', 'Explore Growmax'],
  '/minori-ai': ['enquiry', 'Try an enquiry'],
  '/minori-ai/commerce-agents': ['quiet', 'Find lapsed buyers'],
  '/minori-ai/connect': ['stock', 'Check stock with Minori'],
  '/minori-ai/how-it-works': ['enquiry', 'Review a quote'],
  '/ai-teammates/marketing': ['quiet', 'Try a buyer review'],
  '/ai-teammates/sales': ['reorder', 'Look for reorders'],
  '/ai-teammates/operations': ['supply', 'Check a purchase'],
  '/order-management': ['order', 'Open a sales order'],
  '/customer-app': ['reorder', 'Review a reorder'],
  '/sales-rep-app': ['customer', 'See a buyer account'],
  '/b2b-ecommerce': ['products', 'Open the catalogue'],
  '/dealer-portal-software': ['customer', 'See a buyer account'],
  '/purchase-order-management': ['supply', 'Check a purchase'],
  '/inventory-management': ['stock', 'Check live stock'],
  '/solutions/spare-parts-ecommerce': ['products', 'See the catalogue'],
}
export function Directory({ items }: { items: Story[] }) {
  return (
    <div className="catalogue">
      {items.map((p) => (
        <a key={p.path} href={p.path}>
          <ArrowRight className="catalogue-arrow" />
          <div>
            <h3>{p.label}</h3>
            <p>{p.description}</p>
          </div>
          <ArrowUpRight />
        </a>
      ))}
    </div>
  )
}
export async function Feature({ p }: { p: Story }) {
  const platform = p.path === '/revenue-platform',
    minori = p.path === '/minori-ai',
    pricing = productPricing.has(p.path),
    approval = buyerReview.has(p.path),
    quoting = p.path === '/ai-quoting' || p.path === '/quote-management',
    embedded = showWorkspace && (quoting || ai.includes(p) || p.path === '/purchase-order-management'),
    stage = stages[p.path],
    records = showWorkspace && !embedded && !industries.includes(p)
  const parent =
    platform || minori
      ? undefined
      : industries.includes(p)
        ? '/industries'
        : ai.includes(p)
          ? '/minori-ai'
          : '/revenue-platform'
  const [task, cta] = actions[p.path] || [
    demoTask(p.path),
    industries.includes(p) ? 'Explore the sample workspace' : 'Try the quote workflow',
  ]
  const href = embedded ? (task === 'enquiry' ? '#workspace' : '#try-' + task) : workflow(task)
  const example =
    embedded && quoting && !pricing
      ? ['#capabilities', 'Explore features']
      : pricing
        ? ['#pricing', 'Try product pricing']
        : approval
          ? ['#approval', 'Try buyer approvals']
          : stage !== undefined
            ? ['#sale-example', 'Follow a sale']
            : ['#capabilities', 'Explore features']
  const guide = buyerGuides[p.path]
  const pad = trade[p.path]
  const relevant = features.filter((r) => r[3] === p.path)
  const featured = (await articles())
    .filter(
      (a) =>
        articleTopic(a) === p.path ||
        (p.path.startsWith('/industries/') &&
          p.label
            .toLowerCase()
            .split(/\s+/)
            .filter((w) => w.length > 4)
            .some((w) => a.title.toLowerCase().includes(w))),
    )
    .slice(0, 3)
  return (
    <>
      <Schema page={p} parent={parent} faqs={p.faqs} />
      <CommercialHero p={p} parent={parent} href={href} cta={cta} example={example} />
      {walkthroughs[p.path] && <Walkthrough story={walkthroughs[p.path]} />}
      {pad && <OrderPad p={p} />}
      {platform && <CustomerStrip />}
      {pricing && <PriceExample />}
      {embedded && <Workspace initial={task === 'enquiry' ? task : 'overview'} />}
      {stage !== undefined && !(embedded && quoting) && (
        <div id="sale-example">
          <Cycle start={stage} />
        </div>
      )}
      {(minori || platform) && (
        <section className="shell chapterlist">
          <h2 className="big">
            {minori ? 'Work with' : 'One place for'} <em>{minori ? 'Minori.' : 'every order.'}</em>
          </h2>
          <Directory
            items={
              minori
                ? ai.filter((x) => x.path.startsWith('/ai-teammates/') || x.path === '/ai-quoting')
                : [...commerce.slice(0, -1), ...selling]
            }
          />
        </section>
      )}
      {[
        '/solutions/spare-parts-ecommerce',
        '/b2b-ecommerce-for-manufacturers',
        '/revenue-platform/partner-commerce',
      ].includes(p.path) && <SapBanner />}
      <section
        id="capabilities"
        className={'workflow' + (pad ? ' with-pad' : ai.includes(p) ? ' for-teams' : ' for-selling')}
      >
        <div className="shell">
          <div>
            <span className="eyebrow">A day on the job</span>
            <h2>{p.example}</h2>
            <a href={href}>
              {cta} <ArrowRight />
            </a>
          </div>
          <ol>
            {p.steps.map(([heading, body], i) => (
              <li key={heading}>
                <b>0{i + 1}</b>
                <div>
                  <h3>{heading}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <BuyerEvidence path={p.path} />
      {approval && <ApprovalExample />}
      {records && <Records />}
      {minori && (
        <section className="shell related">
          <h2>Working with Minori</h2>
          <div>
            {ai
              .filter((a) => a.path.startsWith('/minori-ai/'))
              .map((a) => (
                <a href={a.path} key={a.path}>
                  {a.label} <ArrowRight />
                </a>
              ))}
          </div>
        </section>
      )}
      {featured.length > 0 && (
        <section className="shell related">
          <h2>From the field</h2>
          <div>
            {featured.map((a) => (
              <a href={'/blog/' + a.slug} key={a.slug}>
                {a.title}
                <ArrowRight />
              </a>
            ))}
          </div>
        </section>
      )}
      {relevant.length > 0 && (
        <section className="shell specific">
          <h2>What you can do</h2>
          <div>
            {relevant.map(([, name, body]) => (
              <div key={name}>
                <details className="expandrow">
                  <summary>
                    {name}
                    <Plus />
                  </summary>
                  <p>{body}</p>
                </details>
              </div>
            ))}
          </div>
        </section>
      )}
      <CapabilityLinks pricing={pricing} approval={approval} />
      {guide && (
        <section className="shell guide-brief" aria-labelledby="guide-question">
          <div>
            <span className="kicker">Buyer’s guide</span>
            <h2 id="guide-question">{guide.question}</h2>
            <p>{guide.answer}</p>
          </div>
          <div className="guide-actions">
            <a href={guide.docs}>
              {guide.label} <ArrowRight />
            </a>
            <Signup
              place="buyers_guide"
              className="guide-signup"
              plan={signupIntent(p.path).plan.name}
              label="Create your workspace"
            />
          </div>
        </section>
      )}
      <FAQ questions={p.faqs} />
      <Related paths={p.related} />
      <End
        initial={signupIntent(p.path).plan.name}
        title={pad ? 'Bring your own' : ai.includes(p) ? 'Put Minori' : 'Try the next'}
        accent={pad ? 'enquiry.' : ai.includes(p) ? 'to work.' : 'order.'}
      />
    </>
  )
}
export function Comparison({ v }: { v: (typeof vendors)[number] }) {
  const test = testsByVendor[v.path]
  const questions = test.questions
  const guide = buyerGuides[v.first] ?? buyerGuides[v.second]
  const comparisonTask = /\/(?:corevist|sap-commerce-cloud)-alternatives$/.test(v.path)
    ? 'sap'
    : demoTask(v.first)
  return (
    <>
      <Schema page={v} parent="/revenue-platform/compare" faqs={questions} />
      <section className="shell faceoff">
        <Crumb parent="/revenue-platform/compare" label={v.label} />
        <p>{v.topic}</p>
        <h1>
          {v.label} <em>alternatives.</em>
        </h1>
        <p className="lead">{v.need}</p>
        <div className="pair">
          <TopicSignup place="comparison_hero" plan={signupIntent(v.path).plan.name} />
          <a href="/pricing" className="outline">
            Compare costs
          </a>
        </div>
        <div className="sides">
          <div>
            <h2>{v.label}</h2>
            <p>{test.strength}</p>
            <a href={v.source} rel="noopener" target="_blank">
              {v.label} source <ArrowUpRight />
            </a>
            {v.label === 'SparkLayer' && (
              <p>
                <a href="https://www.sparklayer.io/ai/" rel="noopener" target="_blank">
                  SparkLayer Intelligent Cart <ArrowUpRight />
                </a>
              </p>
            )}
          </div>
          <div>
            <h2>Growmax</h2>
            <p>{test.growmax}</p>
            <a href={v.first}>
              See {info(v.first)?.label?.toLowerCase()} <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <section className="compare-test">
        <div className="shell">
          <h2>{v.question}</h2>
          <p>{v.test}</p>
        </div>
      </section>
      <Assessment steps={test.steps} label={v.label} />
      <div className="shell guide-brief compare-brief">
        <div>
          <span className="kicker">Run your own test</span>
          <h2>{guide?.question ?? v.topic}</h2>
          <p>
            {guide?.answer ?? 'Use the same sample order in each product and compare what your team can see.'}
          </p>
        </div>
        <div className="guide-actions">
          <a href={workflow(comparisonTask)}>
            Test this workflow <ArrowRight />
          </a>
          {guide && (
            <a href={guide.docs}>
              {guide.label} <ArrowRight />
            </a>
          )}
        </div>
      </div>
      <Related paths={[v.first, v.second, '/features', '/revenue-platform/compare']} />
      <FAQ questions={questions} />
      <End initial={signupIntent(v.path).plan.name} title="Start with your" accent="toughest order." />
    </>
  )
}
export function Hub({ path }: { path: string }) {
  const p = info(path)!
  const compare = path === '/revenue-platform/compare'
  return (
    <>
      <Schema page={p} faqs={hubQuestions[path]} />
      {compare ? (
        <>
          <Intro
            kicker="Buyer’s guide"
            title="Which platform"
            accent="fits your sale?"
            lead="Use a real sales scenario to compare what each product does. Score each workflow and save your own shortlist."
          />
          <section className="shell sap-eval">
            <div>
              <h2>Choosing a storefront for SAP?</h2>
              <p>Compare a dealer order from the material number to the sales order reference.</p>
            </div>
            <div>
              <a href="/comparisons/corevist-alternatives">
                Growmax vs Corevist <ArrowRight />
              </a>
              <a href="/comparisons/sap-commerce-cloud-alternatives">
                Growmax vs SAP Commerce Cloud <ArrowRight />
              </a>
              <a href="/sap-integration">
                How SAP integration works <ArrowRight />
              </a>
            </div>
          </section>
          <CompareIndex
            entries={vendors.map((v) => ({
              path: v.path,
              label: v.label,
              topic: v.topic,
              focus: testsByVendor[v.path].focus,
            }))}
          />
          <section className="shell feature-tease">
            <h2>Already using ChatGPT, Claude, Gemini or Grok?</h2>
            <a href="/compare/ai-assistants" className="solid">
              Compare AI assistants <ArrowRight />
            </a>
          </section>
        </>
      ) : (
        <>
          <Intro
            kicker="Industries"
            title="Start with what"
            accent="you sell."
            lead="Choose a trade, open a buyer’s request and see which detail could change the order."
          />
          <IndustryDirectory
            entries={industries.map((v) => ({
              path: v.path,
              label: v.label,
              description: v.description,
              terms: trade[v.path].terms,
            }))}
          />
          <section className="shell feature-tease">
            <h2>Looking for spare parts?</h2>
            <a className="outline" href="/solutions/spare-parts-ecommerce">
              See aftermarket sales <ArrowRight />
            </a>
          </section>
        </>
      )}
      {hubQuestions[path] && <FAQ questions={hubQuestions[path]} />}
      <End />
    </>
  )
}
export function Editorial({ path }: { path: string }) {
  const p = info(path)!
  return (
    <>
      <Schema page={p} faqs={hubQuestions[path]} />
      {path === '/company/about' ? (
        <>
          <Intro
            kicker="About Growmax"
            title="We build for the people"
            accent="behind the order."
            lead="Sales reps know the buyer. A warehouse knows what can ship. We built Growmax to give both teams a shared view of the sale."
          />
          <section className="chapter shell">
            <img className="chapter-image" src="/factory-floor.jpg" alt="Industrial manufacturing plant" />
            <div>
              <h2 className="big">
                From the shop floor <em>to the field.</em>
              </h2>
              <p>
                Our focus is distributors and manufacturers who sell through a mix of people and digital
                channels. A quote might start in a spreadsheet, change during a site visit and become a
                reorder months later.
              </p>
              <p>
                Growmax brings those moments together. Minori helps the people doing the work see what needs
                attention and prepare the next action.
              </p>
              <a href="/revenue-platform">
                Explore the platform <ArrowRight />
              </a>
            </div>
          </section>
          <div className="shell people">
            <div>
              <h3>Sudhakar Varatharajan</h3>
              <b>Founder & CEO</b>
              <p>Experience in industrial automation and business software at Siemens, SAP and Mindtree.</p>
            </div>
            <div>
              <h3>Aravindan Varatharajan</h3>
              <b>Director, Business Growth</b>
              <p>
                Experience in analytics, business development and process improvement at Microsoft and
                Softura.
              </p>
            </div>
          </div>
          <section className="shell guide-brief">
            <div>
              <span className="kicker">Customer work</span>
              <h2>How does a field service visit become a parts order?</h2>
              <p>
                Schwing Stetter connected its spare parts portal to SAP ECC. Service engineers could prepare
                quotes in the field across 50 branches. A dealer’s order starts with the part the engineer
                identified and the unit the factory can supply.
              </p>
            </div>
            <div className="guide-actions">
              <a href="/customers#schwing-stetter">
                Read the customer story <ArrowRight />
              </a>
              <a href="/sap-integration">
                Explore the SAP workflow <ArrowRight />
              </a>
            </div>
          </section>
          <End />
        </>
      ) : path === '/write-for-us' ? (
        <>
          <Intro
            kicker="Growmax Intelligence"
            title="Write for"
            accent="Growmax."
            lead="Show a distributor how you solved a problem. A price break that hurt margin, a warehouse that kept running out or a sales process you rebuilt could make a useful guide."
          />
          <div className="reading prose">
            <h2>What we publish</h2>
            <p>
              We welcome original articles about B2B ecommerce, field sales, spare parts, inventory, pricing,
              purchasing, dealer networks and the practical use of AI in sales.
            </p>
            <h2>What evidence helps readers decide?</h2>
            <p>
              A quoting article might show one anonymised enquiry line, the matching mistake a rep caught and
              the final calculation. For wholesale ordering, show how a change in case size affected the
              reorder. Explain the assumptions and how you measured the outcome.
            </p>
            <h2>What makes a useful pitch?</h2>
            <ul>
              <li>Tell us who has the problem and the decision they need to make.</li>
              <li>Describe one first-hand example, including what went wrong.</li>
              <li>
                Send a short outline and links to supporting research. Get permission for any customer
                material.
              </li>
            </ul>
            <h2>Submission guidelines</h2>
            <p>
              Write 1,500 to 3,000 words of original, unpublished work. Use descriptive headings, short
              paragraphs, sources and at least one relevant image or diagram. Please disclose commercial
              relationships. We decline advertorials and paid links.
            </p>
            <p>
              Send your pitch, a brief bio and a writing sample to{' '}
              <a href="mailto:content@growmax.io">content@growmax.io</a>.
            </p>
            <a href="/blog">
              Read the latest articles <ArrowRight />
            </a>
          </div>
        </>
      ) : (
        <>
          <Intro
            kicker="Growmax and general AI assistants"
            title="Your AI knows the question."
            accent="Who owns the quote?"
            lead="ChatGPT, Claude, Gemini and Grok can help you reason about an enquiry. To commit a price, you also need the buyer, current catalogue, stock, authority to act and a saved sales record."
          />
          <section className="chapter shell">
            <Art art="doc" eager />
            <div>
              <h2 className="big">
                Give both <em>the same file.</em>
              </h2>
              <p>
                Ask for four reels of cable and sixteen breakers. Then change the quantity and ask which price
                applies, whether the order can ship and where the approved quote will live.
              </p>
              <p>
                A connected assistant can work with tools you give it. Growmax supplies the sales records,
                pricing and transaction history. Minori works inside that system, with the permissions of your
                team.
              </p>
              <Action href={workflow('enquiry')} title="Test the enquiry" />
            </div>
          </section>
          <section className="chapter shell">
            <div>
              <h2 className="big">
                Keep the chat <em>you like.</em>
              </h2>
              <p>
                Where supported, connect ChatGPT or Claude to Growmax using MCP. Ask about an order in your
                preferred conversation and check the same record in Growmax. Access depends on your assistant,
                enabled tools and permissions.
              </p>
              <a href="/minori-ai/connect">
                Review connection options <ArrowRight />
              </a>
            </div>
            <Art art="phone" />
          </section>
          <FAQ questions={hubQuestions[path]} />
          <Related paths={['/minori-ai', '/ai-quoting', '/pricing']} />
          <End />
        </>
      )}
    </>
  )
}
