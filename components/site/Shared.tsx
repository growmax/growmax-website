import { signupUrl } from '@/lib/site/signup'
import { ArrowRight, ArrowUpRight, Plus, ChevronRight } from 'lucide-react'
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
}: {
  title?: string
  accent?: string
}) {
  return (
    <section className="finish">
      <h2 className="big">
        {title} <em>{accent}</em>
      </h2>
      <div className="pair">
        <a className="solid" href={signupUrl()}>
          Get started <ArrowUpRight />
        </a>
        <a className="outline" href="/demo">
          Book a demo
        </a>
      </div>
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
}: {
  kicker: string
  title: string
  accent: string
  lead: string
}) {
  return (
    <div className="intro shell">
      <div className="eyebrow">{kicker}</div>
      <h1>
        {title} <em>{accent}</em>
      </h1>
      <p className="lead">{lead}</p>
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
