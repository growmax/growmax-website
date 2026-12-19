import { Signup } from './Signup'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Check,
  ChevronRight,
  FileText,
  PackageCheck,
  ClipboardCheck,
} from 'lucide-react'
import { customerFacts, sapFaqs, sapSteps } from '@/content/proof'
import { Crumb } from './Shared'

const logos = [
  ['siemens', 'siemens-logo.svg', 1000, 159, 'Partner commerce'],
  ['schwing-stetter', 'schwing-stetter-logo.png', 1024, 334, 'Spare parts'],
  ['obo-bettermann', 'obo-bettermann-logo.svg', 692, 425, 'Dealer ordering'],
] as const
function Logo({ index }: { index: number }) {
  const [id, src, w, h] = logos[index]
  return (
    <img
      className={'gm-proof-logo gm-proof-' + id}
      src={'/images/' + src}
      width={w}
      height={h}
      alt={customerFacts[index][0]}
    />
  )
}
function CustomersNav({ local = false }: { local?: boolean }) {
  return (
    <nav className="gm-proof-logos" aria-label="Customer stories">
      {logos.map(([id, , , , label], i) => (
        <a href={(local ? '' : '/customers') + '#' + id} key={id}>
          <Logo index={i} />
          {local && (
            <span>
              {label} <ArrowDown />
            </span>
          )}
        </a>
      ))}
    </nav>
  )
}
export function CustomerStrip() {
  return (
    <section className="shell gm-proof-strip" aria-label="Growmax customers">
      <a href="/customers">
        Meet our customers <ArrowRight />
      </a>
      <CustomersNav />
    </section>
  )
}
function Conclusion({ sap = false }: { sap?: boolean }) {
  return (
    <section className="shell gm-proof-close">
      <div>
        <h2>
          {sap ? 'Start with' : 'Price your first'} <em>{sap ? 'one order.' : 'enquiry.'}</em>
        </h2>
        <p>
          {sap
            ? 'Scale includes API access. Confirm your SAP release and connector requirements with us before you subscribe. Implementation is scoped separately.'
            : 'See how an enquiry from a dealer becomes a quote your sales team can review.'}
        </p>
      </div>
      <Signup
        place="story_close"
        plan={sap ? 'Scale' : undefined}
        label={sap ? 'Sign up for Scale' : 'Sign up for Growmax'}
      />
    </section>
  )
}
export function Customers() {
  return (
    <>
      <section className="gm-proof-lead">
        <img src="/factory-floor.jpg" width="1280" height="924" alt="" fetchPriority="high" />
        <div className="shell">
          <Crumb label="Customers" />
          <h1>
            How manufacturers <br />
            sell <em>through partners.</em>
          </h1>
          <p>
            Meet three Growmax customers and the people who sell their products, from electrical distributors
            to service engineers on site.
          </p>
          <Signup place="customers_hero" label="Sign up for Growmax" />
        </div>
      </section>
      <div className="shell gm-proof-index">
        <CustomersNav local />
      </div>
      <div className="shell gm-proof-cases">
        <article id="siemens">
          <div>
            <Logo index={0} />
            <h2>One dealer portal for four countries.</h2>
            <p>
              Smaller contractors needed a way to place routine orders without waiting for a rep. At Siemens,
              large accounts already took up much of the team’s time.
            </p>
            <p>
              A shared portal gave contractors, channel partners and sales reps a place to work together.
              Partners could place an order using the pricing and rules already in the ERP.
            </p>
            <a href="/blog/siemens-partner-commerce-dealer-portal">
              Read the Siemens story <ArrowRight />
            </a>
          </div>
          <figure className="gm-proof-network">
            <div>
              <strong>300+</strong>channel partners
            </div>
            <div>
              <strong>100,000+</strong>customers reached
            </div>
            <figcaption>India · Indonesia · Vietnam · Thailand</figcaption>
          </figure>
        </article>
        <article id="schwing-stetter">
          <div>
            <Logo index={1} />
            <h2>A parts quote at the job site.</h2>
            <p>
              More than 800 service engineers across 50 Schwing Stetter branches handled parts quotes and
              orders manually. A customer with equipment down had to wait for a price.
            </p>
            <p>
              With Growmax connected to SAP ECC, engineers could prepare a quote in the field using the agreed
              price for the part. Dealers could order spares through the same portal.
            </p>
            <a href="/sap-integration">
              See how SAP fits in <ArrowRight />
            </a>
          </div>
          <figure className="gm-proof-gauge">
            <svg viewBox="0 0 300 172" aria-hidden="true">
              <path d="M14 154 A136 136 0 0 1 286 154" className="track" pathLength="100" />
              <path d="M14 154 A136 136 0 0 1 286 154" className="reach" pathLength="100" />
            </svg>
            <strong>74%</strong>
            <figcaption>improvement in quote response time</figcaption>
            <small>Schwing Stetter also saw a 27% increase in direct orders.</small>
          </figure>
        </article>
        <article id="obo-bettermann">
          <div>
            <Logo index={2} />
            <h2>From approved quote to dealer order.</h2>
            <p>
              OBO Bettermann’s electrical distributors used phone calls and email to place orders. A rep had
              to follow the conversation from quotation to approval and answer status questions along the way.
            </p>
            <p>
              In the Growmax partner portal, dealers could approve a quotation, turn it into an order and
              check progress themselves. The team could spend more time on orders that needed a decision.
            </p>
            <a href="/blog/revamping-the-order-process-obo-bettermanns-digital-transformation">
              Read the OBO Bettermann story <ArrowRight />
            </a>
          </div>
          <figure className="gm-proof-route">
            <figcaption>Dealer self-service</figcaption>
            <div>
              <FileText />
              Review the quotation
              <Check />
            </div>
            <div>
              <ClipboardCheck />
              Approve the lines
              <Check />
            </div>
            <div>
              <PackageCheck />
              Place the order
              <Check />
            </div>
          </figure>
        </article>
        <p className="gm-proof-attribution">
          Figures reflect the individual customer projects described by Growmax.
        </p>
      </div>
      <Conclusion />
    </>
  )
}
function OrderExample() {
  return (
    <fieldset id="sample-order" className="gm-proof-spec">
      <legend>Sample order flow</legend>
      {sapSteps.map((step, i) => (
        <input
          key={step.label}
          type="radio"
          name="handoff"
          id={'gm-step-' + i}
          aria-controls={'gm-content-' + i}
          aria-describedby={'gm-caption-' + i}
          value={i}
          defaultChecked={i === 0}
        />
      ))}
      <div className="gm-proof-options">
        {sapSteps.map((s, i) => (
          <label htmlFor={'gm-step-' + i} key={s.label}>
            {s.label}
          </label>
        ))}
      </div>
      {sapSteps.map((s, i) => (
        <div className="gm-proof-step" id={'gm-content-' + i} key={s.label}>
          <div className="gm-proof-wire">
            <span>{s.from}</span>
            <span aria-hidden="true">
              <ChevronRight />
            </span>
            <span>{s.to}</span>
          </div>
          <div className="gm-proof-slip">
            <h2>{s.title}</h2>
            <dl>
              {s.data.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p id={'gm-caption-' + i}>{s.note}</p>
        </div>
      ))}
    </fieldset>
  )
}
export function Sap() {
  return (
    <>
      <section className="shell gm-proof-sap">
        <div>
          <Crumb label="SAP integration" parent="/revenue-platform" />
          <h1>
            A dealer portal <br />
            <em>connected to SAP.</em>
          </h1>
          <p>
            Dealers want to know what a part costs and when it can ship. Connect Growmax to SAP ECC or SAP
            S/4HANA so your reps and buyers can check an order before anyone promises a delivery date.
          </p>
          <Signup place="sap_hero" plan="Scale" label="Sign up for Scale" />
          <small className="sap-signup-note">
            API access is included. SAP implementation is scoped separately.
          </small>
        </div>
        <OrderExample />
      </section>
      <section className="gm-proof-band">
        <div className="shell">
          <h2>
            On site with
            <br />
            <em>Schwing Stetter.</em>
          </h2>
          <div>
            <p>
              For service engineers across 50 branches, quoting replacement parts meant checking prices by
              hand. Growmax connected the spares portal to SAP ECC so engineers could prepare quotes while
              visiting customers.
            </p>
            <a href="/customers#schwing-stetter">
              See the results <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
      <section className="shell gm-proof-matrix">
        <div>
          <h2>What moves between Growmax and SAP?</h2>
          <p>
            Start with one representative order. Decide where each record lives, who can change it and how
            fresh the information needs to be. Use these examples to scope your integration.
          </p>
        </div>
        <dl>
          {[
            [
              'Customer accounts',
              'SAP to Growmax',
              'Match the sold-to account, ship-to addresses and payment terms to the dealer’s login.',
            ],
            [
              'Materials and units',
              'SAP to Growmax',
              'Connect a buyer’s catalogue item to the correct material number. Check if the price applies to a pack or to one piece.',
            ],
            [
              'Prices and availability',
              'Growmax to SAP and back',
              'Request a price for the selected quantity. Check what the supplying plant can commit for the requested date.',
            ],
            [
              'Sales orders',
              'Growmax to SAP',
              'Pass the accepted items, quantities and buyer reference to SAP. Keep the returned order number with the original request.',
            ],
            [
              'Deliveries and invoices',
              'SAP to Growmax',
              'Show dealers what shipped, which lines remain open and where to find the invoice.',
            ],
          ].map(([topic, flow, body]) => (
            <div key={topic}>
              <dt>
                {topic}
                <span>{flow}</span>
              </dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="shell gm-proof-learn">
        <div>
          <h2>Planning an SAP integration</h2>
          <a href="/blog/transforming-your-digital-landscape-integrating-third-party-applications-with-sap-ecc-through-sap-connector">
            Read the SAP ECC guide <ArrowUpRight />
          </a>
          <a href="/comparisons/sap-commerce-cloud-alternatives">
            Compare SAP Commerce Cloud <ArrowUpRight />
          </a>
          <a href="/comparisons/corevist-alternatives">
            Compare Corevist <ArrowUpRight />
          </a>
          <a href="/comparisons/sana-commerce-alternatives">
            Compare Sana Commerce <ArrowUpRight />
          </a>
          <a href="/demo?workflow=sap">
            Discuss your SAP connection <ArrowUpRight />
          </a>
        </div>
        <div>
          {sapFaqs.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <ChevronRight />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Conclusion sap />
    </>
  )
}
