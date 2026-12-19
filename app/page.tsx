import { CustomerStrip } from '@/components/site/Proof'
import { SapBanner } from '@/components/site/Commercial'
import { Cycle, SectorSwitch } from '@/components/site/Explore'
import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, FileText } from 'lucide-react'
import { plans } from '@/content/pricing'
import { homeQuestions, info } from '@/content/pages'
import { Mark } from '@/components/site/Mark'
import { Workspace } from '@/components/site/Workspace'
import { ProductTour } from '@/components/site/ProductTour'
import { KnowledgeExample } from '@/components/site/KnowledgeExample'
import { MinoriOnDuty } from '@/components/site/MinoriOnDuty'
import { HeroScene } from '@/components/site/HeroScene'
import { Walkthrough } from '@/components/site/Walkthrough'
import { Signup, soloLabel } from '@/components/site/Signup'
import { Art, FAQ, End } from '@/components/site/Shared'
import { Schema, seo } from '@/lib/site/seo'

import { workflow, showWorkspace } from '@/lib/site/workflow'
const page = info('/')!
export const metadata = seo(page)
const prompts = [
  [
    'doc',
    'Sales',
    '“Create a quote from this enquiry list for Ridgeline.”',
    'enquiry',
    'Build the quote',
    '/ai-quoting',
  ],
  [
    'goods',
    'Marketing',
    '“Which regular buyers haven’t ordered in 60 days?”',
    'quiet',
    'Try with Minori',
    '/ai-teammates/marketing',
  ],
  [
    'lift',
    'Operations',
    '“Do we need more cable after incoming purchases arrive?”',
    'supply',
    'Try with Minori',
    '/ai-teammates/operations',
  ],
] as const
function Pin({ left = false }: { left?: boolean }) {
  const Icon = left ? FileText : CheckCircle2
  return (
    <a className={'pin ' + (left ? 'left' : 'right')} href={workflow(left ? 'quote' : 'order', true)}>
      <span className="callout">
        <Icon />
        <span>{left ? 'Quote sent' : 'Order confirmed'}</span>
        <span className="peek">
          <b>Ridgeline Construction</b>
          <small>
            Open {left ? 'QT26120066' : 'SO-202612-0024'} <ArrowRight />
          </small>
        </span>
        <ChevronRight />
      </span>
      <span className="wire" />
    </a>
  )
}
export default function Home() {
  return (
    <>
      <Schema
        page={page}
        faqs={homeQuestions}
        extra={[
          {
            '@type': 'SoftwareApplication',
            name: 'Growmax',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web, iOS, Android',
            description: page.description,
            url: 'https://www.growmax.io/',
            offers: {
              '@type': 'Offer',
              price: String(plans[0].price),
              priceCurrency: 'USD',
              url: 'https://www.growmax.io/pricing',
            },
          },
        ]}
      />
      <HeroScene
        copy={
          <div className="copy">
            <a className="meet" href="/minori-ai">
              <Mark />
              <span>Meet Minori, your AI teammate</span>
              <ChevronRight />
            </a>
            <h1>
              Your B2B sales team,
              <br />
              <em>always on.</em>
            </h1>
            <p>
              Minori turns enquiries into quotes and spots reorders across your B2B store, rep app and
              customer app.
            </p>
            <div className="pair hero-buttons">
              <Signup place="home_hero" plan="Solo" label={soloLabel} />
              <a className="outline" href={showWorkspace ? '#workspace' : '#watch-enquiry'}>
                {showWorkspace ? 'Try the real app' : 'Watch Minori quote'} <ArrowDown />
              </a>
            </div>
          </div>
        }
      >
        <MinoriOnDuty />
        <Pin left />
        <Pin />
      </HeroScene>
      {showWorkspace ? <Workspace initial="draft" /> : <ProductTour />}
      <CustomerStrip />
      <KnowledgeExample />
      <Walkthrough home />
      <section className="shell stories" id="stories">
        <div className="sectiontitle">
          <div className="kicker">
            <Mark />
            Minori AI
          </div>
          <h2 className="big">
            While your team <em>is out selling.</em>
          </h2>
          <p className="lead">
            Put Minori to work on the next enquiry, a buyer who’s gone quiet or tomorrow’s stock check.
          </p>
        </div>
        <div className="usecases">
          {prompts.map(([art, label, text, task, cta, path]) => (
            <div key={task}>
              <a className="prompt" href={workflow(task, true)}>
                <Art art={art} />
                <span className="label">{label}</span>
                <span className="question">{text}</span>
                <span className="link">
                  {cta}
                  <ArrowRight />
                </span>
              </a>
              <a href={path} className="readlink">
                {task === 'enquiry' ? 'Explore AI quoting software' : task === 'quiet' ? 'Explore marketing with Minori' : 'Explore stock planning'} <ChevronRight />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="shell sell">
        <h2 className="big">Every channel. Every shift.</h2>
        <div>
          {[
            [
              'B2B ecommerce',
              'Show each account its prices and let buyers order by case, pack or piece.',
              '/b2b-ecommerce',
              'food-beverage',
            ],
            [
              'Field sales',
              'Take an order at the counter, at a job site or between visits.',
              '/sales-rep-app',
              'safety-ppe',
            ],
            [
              'Dealer portals',
              'Let dealers accept quotes, review branch purchases and check deliveries.',
              '/dealer-portal-software',
              'pump-valve',
            ],
            [
              'Customer app',
              'Reorder regular items at current prices straight from a phone.',
              '/customer-app',
              'packaging-distributors',
            ],
          ].map(([title, body, url, image]) => (
            <a key={url} href={url}>
              <img alt="" loading="lazy" src={'/trade/' + image + '.webp'} />
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </section>
      <Walkthrough story="reorder" home />
      <Cycle />
      <section className="shell feature-tease">
        <div>
          <h2>How would your team price this order?</h2>
          <p>
            See how <a href="/b2b-pricing">customer-specific pricing</a> changes a ten-reel order.
            Then follow the <a href="/quote-management">quote</a> through a revision and test
            {' '}<a href="/order-approvals">a buyer’s approval limit</a>.
          </p>
        </div>
        <a className="solid" href="/features">
          Explore features <ArrowRight />
        </a>
      </section>
      <SapBanner />
      <SectorSwitch />
      <section className="shell banner">
        <div>
          <h2 className="big">
            Every plan <em>includes Minori.</em>
          </h2>
          <p>
            From ${plans[0].price} per month with {plans[0].credits} Minori credits.
          </p>
        </div>
        <a className="outline" href="/pricing">
          Estimate your cost <ArrowRight />
        </a>
      </section>
      <FAQ questions={homeQuestions} />
      <End />
    </>
  )
}
