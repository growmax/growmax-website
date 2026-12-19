'use client'
import { signupUrl } from '@/lib/site/signup'
import { useEffect, useState } from 'react'
import { Check, ArrowRight, Plus } from 'lucide-react'
import { plans, rates, packs, matrix, topUps, packTerms } from '@/content/pricing'
import { Mark } from './Mark'
const fmt = (n: number) => n.toLocaleString('en-US')
export default function Pricing() {
  const [plan, setPlan] = useState(0),
    [usage, setUsage] = useState(rates.map((r) => r[2]))
  // Keep the selector and checkout link in sync even when a visitor acts before hydration.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const total = usage.reduce((sum, n, i) => sum + n * rates[i][1], 0)
  const p = plans[plan],
    add = packs(total - p.credits)
  const choose = (i: number, placement = 'pricing_card') => (
    <a
      data-signup={placement}
      className={plans[i].name === 'Commerce' ? 'solid' : 'outline'}
      href={signupUrl(plans[i].name)}
    >
      Choose {plans[i].name} <ArrowRight />
    </a>
  )
  return (
    <section className="shell costs">
      <div className="plans">
        {plans.map((pl, i) => (
          <article className={'plan ' + (pl.name === 'Commerce' ? 'pick' : '')} key={pl.name}>
            <div className="row apart">
              <h3>{pl.name}</h3>
              {pl.name === 'Commerce' && <span className="eyebrow">For teams</span>}
            </div>
            <p className="blurb">{pl.fit}</p>
            <div className="priceline">
              <span className="planprice">${fmt(pl.price)}</span>
              <span className="tiny">/ month</span>
            </div>
            <div className="credits">
              <Mark />
              {fmt(pl.credits)} Minori credits / month
            </div>
            {choose(i)}
            <ul>
              {pl.features.map((t) => (
                <li key={t}>
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="footdemo">
        Monthly prices in USD · Unlimited orders and quotes · 0% platform commission
      </div>
      <details className="priceutil">
        <summary>
          Compare business features <Plus />
        </summary>
        <div className="plan-matrix" role="region" aria-label="Plan comparison" tabIndex={0}>
          {matrix.map((row) => (
            <div key={row[0]} className="matrix">
              {row.map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </details>
      <div className="estimator" id="calculator">
        <div className="eyebrow">Monthly AI credit calculator</div>
        <h2 className="big">
          Price the <em>work you do.</em>
        </h2>
        <p className="lead">
          Enter the tasks you expect Minori to complete this month. Each task has a fixed credit cost. Reading
          one enquiry and drafting a quote together cost 15 credits. We’ve started with ten of each, exactly
          what Solo includes.
        </p>
        <div className="calcs">
          <div>
            {rates.map(([label, unit], i) => (
              <label className="unitrow" key={label}>
                <span className="pair">
                  {label}
                  <span className="tiny">
                    {unit} credit{unit > 1 ? 's' : ''} each
                  </span>
                </span>
                <input
                  type="number"
                  aria-label={label + ' per month'}
                  disabled={!ready}
                  min="0"
                  max="99999"
                  value={usage[i] || ''}
                  placeholder="0"
                  onChange={(e) => {
                    const n = Math.max(0, Math.min(99999, Math.floor(Number(e.target.value))))
                    setUsage((prev) => prev.map((q, j) => (i === j ? n : q)))
                  }}
                />
              </label>
            ))}
            <p className="note">{packTerms}</p>
          </div>
          <div className="math">
            <label className="field">
              Your plan
              <select disabled={!ready} value={plan} onChange={(e) => setPlan(+e.target.value)}>
                {plans.map((v, i) => (
                  <option key={v.name} value={i}>
                    {v.name} · ${fmt(v.price)}
                  </option>
                ))}
              </select>
            </label>
            <div className="result" aria-live="polite">
              {[
                ['Credits needed', fmt(total)],
                ['Included', fmt(p.credits)],
                ['Top-ups', '$' + fmt(add.price)],
              ].map(([k, v]) => (
                <div key={k} className="row apart">
                  <span>{k}</span>
                  <b>{v}</b>
                </div>
              ))}
              <p className="note">
                {add.price
                  ? add.counts
                      .map((n, i) => (n ? n + ' × ' + fmt(topUps[i].credits) + ' credits' : ''))
                      .filter(Boolean)
                      .join(' + ')
                  : 'Your included credits cover this usage.'}
              </p>
              <div className="tiny">Estimated monthly total</div>
              <h3>${fmt(p.price + add.price)}</h3>
              <p className="note">
                Includes your plan and the lowest-cost mix of whole packs for this month. Excludes taxes,
                prior credit balances and other add-ons.
              </p>
              {choose(plan, 'pricing_calculator')}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
