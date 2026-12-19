'use client'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { plans } from '@/content/pricing'
import { Signup } from './Signup'

const uses = [
  ['Just me', 'B2B store, rep app and buyer app'],
  ['Sales team', 'Shared catalogue, quotes and orders'],
  ['Approvals', 'Buyer approvals, purchasing and transfers'],
  ['API access', 'APIs, webhooks and custom branding'],
]
const amount = (n: number) => n.toLocaleString('en-US')

export default function PlanChoice({ initial, place = 'closing' }: { initial?: string; place?: string }) {
  const [index, select] = useState(() =>
    Math.max(
      0,
      plans.findIndex((p) => p.name === initial),
    ),
  )
  const active = plans[index]
  return (
    <div className="start-choice">
      <div className="start-uses" role="group" aria-label="Choose what you need">
        {plans.map((p, i) => (
          <button type="button" key={p.name} aria-pressed={index === i} onClick={() => select(i)}>
            {uses[i][0]}
          </button>
        ))}
      </div>
      <div className="start-body">
        <div aria-live="polite" aria-atomic="true">
          <div className="start-cost">
            <b>{active.name}</b>
            <span>
              ${amount(active.price)}
              <small> / month</small>
            </span>
          </div>
          <p>{uses[index][1]}</p>
          <p>
            {active.staff} {active.staff === 1 ? 'seller' : 'staff'} · {amount(active.accounts)} active buyers
            · {amount(active.credits)} Minori credits/month
          </p>
        </div>
        <div className="start-links">
          <Signup place={place} plan={active.name} label={'Sign up for ' + active.name} />
          <a href="/pricing" className="start-compare">
            Compare plans <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
