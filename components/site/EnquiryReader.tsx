'use client'
import { useEffect, useState } from 'react'
import { ArrowDownToLine, ChevronDown, FileSpreadsheet } from 'lucide-react'
import { cases, lines, kit } from '@/content/quoting-benchmark'
import s from './QuotingBenchmark.module.css'

const labels: Record<string, string> = {
  hold: 'Hold for clarification',
  approve: 'Request manager approval',
  draft: 'Draft',
  superseded: 'Superseded',
}
const money = (c: number) => '$' + (c / 100).toFixed(2)
export default function EnquiryReader() {
  const [filter, setFilter] = useState('all')
  const [expanded, setExpanded] = useState(['02'])
  useEffect(() => {
    const navigate = () => {
      const id = location.hash.slice(1)
      if (!lines.some((l) => 'line-' + l.id === id)) return
      setFilter('all')
      setExpanded([id.slice(5, 7)])
      requestAnimationFrame(() =>
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'center' })),
      )
    }
    const repeat = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !location.hash) return
      if (event.target.closest('a')?.getAttribute('href') === location.hash) navigate()
    }
    navigate()
    document.addEventListener('click', repeat)
    window.addEventListener('hashchange', navigate)
    return () => {
      document.removeEventListener('click', repeat)
      window.removeEventListener('hashchange', navigate)
    }
  }, [])
  return (
    <section id="cases" className={'shell ' + s.cases}>
      <div className={s.tag}>The evidence &nbsp; / &nbsp; 01–09</div>
      <div className={s.tools}>
        <h2>
          Read the <em>enquiries.</em>
        </h2>
        <div className={s.filters} aria-label="Filter lines">
          {Object.entries({ all: 'All lines · 21', errors: 'Incorrect · 3', holds: 'Unclear · 5' }).map(
            ([id, label]) => (
              <button
                key={id}
                aria-pressed={filter === id}
                onClick={() => {
                  setFilter(id)
                  setExpanded(id === 'all' ? ['02'] : cases.map((c) => c.id))
                }}
              >
                {label}
              </button>
            ),
          )}
        </div>
      </div>
      <p>
        Compare the recorded product suggestion with the answer key. The commercial decisions show what a
        sales rep should do next.
      </p>
      {cases.map((c) => {
        const group = lines.filter(
          (l) =>
            l.id.startsWith(c.id + '-') && (filter === 'all' || (filter === 'errors' ? !l.correct : !l.sku)),
        )
        if (!group.length) return null
        const open = expanded.includes(c.id)
        return (
          <article className={s.case} key={c.id}>
            <h3>
              <button
                type="button"
                aria-controls={'rfq-' + c.id}
                aria-expanded={open}
                onClick={() =>
                  setExpanded((prev) => (open ? prev.filter((n) => n !== c.id) : [...prev, c.id]))
                }
              >
                <span>{c.id}</span>
                <strong>{c.label}</strong>
                <span>
                  {c.account} · {c.rfq} · Rev {c.revision}
                </span>
                <span className={group.some((l) => !l.correct) ? s.problem : ''}>
                  {group.filter((l) => l.correct).length}/{group.length} correct
                </span>
                <ChevronDown size={19} />
              </button>
            </h3>
            <div hidden={!open} id={'rfq-' + c.id}>
              <div className={s.source}>
                <FileSpreadsheet size={16} />
                {c.account} · {c.rfq} · Rev {c.revision}
                <a href={kit + c.file} download>
                  {c.file} <ArrowDownToLine size={15} />
                </a>
              </div>
              {group.map((l) => (
                <div key={l.id} id={'line-' + l.id} className={s.line}>
                  <div>
                    <small>Buyer line {l.id}</small>
                    <strong>{l.description}</strong>
                    <p>
                      Qty {l.quantity}
                      {l.code ? ' · ' + l.code : ''}
                      {l.target ? ' · Target $' + l.target : ''}
                    </p>
                  </div>
                  <div>
                    <small>Minori preview</small>
                    <strong className={!l.correct ? s.problem : ''}>{l.suggestion || 'No suggestion'}</strong>
                    <p>{l.correct ? 'Correct decision' : 'Incorrect suggestion'}</p>
                  </div>
                  <div>
                    <small>Expected product</small>
                    <strong>{l.sku || 'Ask the buyer'}</strong>
                    <p>
                      {labels[l.action]}
                      {l.sellQty && l.unitCents ? ' · ' + l.sellQty + ' × ' + money(l.unitCents) : ''}
                    </p>
                  </div>
                  <div>
                    <small>Why it matters</small>
                    {l.reason}
                  </div>
                </div>
              ))}
            </div>
          </article>
        )
      })}
    </section>
  )
}
