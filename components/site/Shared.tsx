import { Signup } from './Signup'
import PlanChoice from './PlanChoice'
import { ArrowRight, Plus, ChevronRight } from 'lucide-react'
import { info } from '@/content/pages'
import type { Story } from '@/content/types'
export function Art({ art, eager = false }: { art: Story['art']; eager?: boolean }) {
  return (
    <img
      className="object"
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      width={art === 'goods' || art === 'lift' || art === 'doc' ? 780 : 1260}
      height={art === 'goods' || art === 'lift' || art === 'doc' ? 473 : 840}
      src={'/always/' + art + '.webp'}
    />
  )
}
export function FAQ({ questions }: { questions: string[][] }) {
  return (
    <section id="questions" className="shell faqbox">
      <h2 className="big">
        Good to
        <br /> <em>know.</em>
      </h2>
      <div>
        {questions.map(([q, a]) => (
          <details key={q} className="expandrow">
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
export function End({
  title = 'Ready for the',
  accent = 'next order?',
  initial,
}: {
  title?: string
  accent?: string
  initial?: string
}) {
  return (
    <section className="finish">
      <h2 className="big">
        {title} <em>{accent}</em>
      </h2>
      <PlanChoice initial={initial} />
    </section>
  )
}
export function Crumb({ parent, label }: { parent?: string; label: string }) {
  return (
    <div className="crumb">
      <a href="/">Growmax</a>
      <ChevronRight />
      {parent && (
        <>
          <a href={parent}>{info(parent)?.label || 'Explore'}</a>
          <ChevronRight />
        </>
      )}
      <span>{label}</span>
    </div>
  )
}
export function Related({ paths }: { paths: string[] }) {
  return (
    <section className="shell related">
      <h2>Explore more</h2>
      <div>
        {paths.map((url) => {
          const p = info(url)
          return p ? (
            <a key={url} href={url}>
              <span>{p.label}</span>
              <ArrowRight />
            </a>
          ) : null
        })}
      </div>
    </section>
  )
}
export function Intro({
  kicker,
  title,
  accent,
  lead,
  showSignup = true,
}: {
  kicker: string
  title: string
  accent: string
  lead: string
  showSignup?: boolean
}) {
  return (
    <div className="intro shell">
      <div className="eyebrow">{kicker}</div>
      <h1>
        {title} <em>{accent}</em>
      </h1>
      <p className="lead">{lead}</p>
      {showSignup && <Signup place="intro" label="Sign up for Growmax" />}
    </div>
  )
}
export function Action({ href, title }: { href: string; title: string }) {
  return (
    <a className="solid" href={href}>
      {title}
      <ArrowRight />
    </a>
  )
}
