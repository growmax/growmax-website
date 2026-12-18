'use client'
import { useState, useEffect } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import { plans } from '@/content/pricing'

const choices = [
  ['Price an enquiry', 'enquiry'],
  ['Review repeat customers', 'reorder'],
  ['Check stock and purchases', 'supply'],
  ['Explore an order', 'order'],
  ['See the dashboard', 'overview'],
  ['Review a draft quote', 'quote'],
  ['Spot inactive buyers', 'quiet'],
  ['Check stock availability', 'stock'],
  ['Compare products', 'products'],
  ['Review recent orders', 'orders'],
  ['Review a buyer account', 'customer'],
  ['Check collections', 'collections'],
  ['Track a payment', 'payment'],
  ['Review an invoice', 'invoice'],
]
export default function Start() {
  const options = [...choices, ['Explore SAP integration', 'sap']]
  const [choice, choose] = useState(0),
    [plan, setPlan] = useState(''),
    [sent, done] = useState(false),
    [error, setError] = useState(false),
    [busy, wait] = useState(false)
  const [ready, enable] = useState(false)
  const preview =
    process.env.NEXT_PUBLIC_SITE_PREVIEW === '1' ||
    process.env.NEXT_PUBLIC_GROWMAX_PREVIEW === '1' ||
    process.env.NEXT_PUBLIC_GROWMAX_UAT === '1'
  useEffect(() => {
    enable(true)
    const p = new URLSearchParams(location.search).get('plan')
    const workflow = new URLSearchParams(location.search).get('workflow')
    const pick = options.findIndex((o) => o[1] === workflow)
    if (pick >= 0) choose(pick)
    if (p && plans.some((x) => x.name === p)) setPlan(p)
  }, [])
  return (
    <section className="shell start">
      <div>
        <div className="kicker">
          Book a demo
          {plan ? ' · ' + plan : ''}
        </div>
        <h1>
          Bring us <br />
          <em>a real sale.</em>
        </h1>
        <p className="lead">
          See Minori turn an enquiry into a quote, try a dealer approval or follow an order through two
          deliveries. Choose the workflow that matters to your team.
        </p>
        <img className="start-brand" src="/trade/industrial-manufacturing.webp" alt="" />
      </div>
      <div className="entry">
        {sent ? (
          <>
            <CheckCircle2 />
            <h2>{preview ? 'Your preview is ready.' : 'Request received.'}</h2>
            <p>
              {preview
                ? 'This local walkthrough did not send your details, create an account or book a meeting.'
                : 'The Growmax team will follow up.'}
            </p>
            <a
              className="solid"
              href={
                options[choice][1] === 'sap'
                  ? '/sap-integration#sample-order'
                  : preview
                    ? '/#try-' + options[choice][1]
                    : '/minori-ai'
              }
            >
              {options[choice][1] === 'sap'
                ? 'Explore the SAP example'
                : preview
                  ? 'Try the workflow'
                  : 'Meet Minori'}{' '}
              <ArrowRight />
            </a>
          </>
        ) : (
          <form
            method="post"
            action="/api/demo-requests"
            onSubmit={async (e) => {
              e.preventDefault()
              if (preview) {
                done(true)
                return
              }
              const body = {
                ...Object.fromEntries(new FormData(e.currentTarget)),
                modules: [options[choice][0]],
                companySize: 'Not specified',
                message: 'Walkthrough ' + plan,
              }
              setError(false)
              wait(true)
              try {
                const r = await fetch('/api/demo-requests', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(body),
                })
                if (r.status !== 201) throw Error()
                done(true)
                // Only emit allowlisted product choices after the lead has been stored.
                // Never copy the form, email, company or query string into analytics.
                trackEvent('generate_lead', {
                  form: 'demo',
                  workflow: options[choice][1],
                  plan: plan || 'unspecified',
                })
              } catch {
                setError(true)
              } finally {
                wait(false)
              }
            }}
          >
            <h2>Plan your walkthrough</h2>

            <div className="names">
              <label>
                First name
                <input name="firstName" autoComplete="given-name" required />
              </label>
              <label>
                Last name
                <input name="lastName" autoComplete="family-name" required />
              </label>
            </div>
            <label>
              Work email
              <input type="email" name="email" autoComplete="email" required />
            </label>
            <label>
              Company
              <input name="company" required />
            </label>
            <label>
              Show me how to
              <select value={choice} onChange={(e) => choose(+e.target.value)}>
                {options.map(([text], i) => (
                  <option value={i} key={text}>
                    {text}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit" className="solid" disabled={busy || !ready}>
              {busy ? 'Submitting…' : preview ? 'Preview my demo' : 'Request a demo'} <ArrowRight />
            </button>
            <div className="note">
              {preview
                ? 'Local preview only. No meeting will be booked and no personal details will be sent.'
                : 'By continuing, you agree to our privacy policy.'}
            </div>
            {error && <div role="alert">Your request could not be sent. Please try again.</div>}
          </form>
        )}
      </div>
    </section>
  )
}
