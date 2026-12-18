'use client'

import { exampleLines, subtotalCents, sampleUSD } from '@/content/evidence'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  FileSpreadsheet,
  CalendarClock,
  Layers3,
  ShoppingBasket,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react'
import { Mark } from './Mark'
import { workflow } from '@/lib/site/workflow'

// Sample outputs are deliberately separate from the real, authenticated workspace.
// The three request lines follow public/ridgeline-enquiry.csv. The prices match the fictional Ridgeline draft QT26120068.
const cases = {
  enquiry: {
    label: 'AI quoting',
    Icon: FileSpreadsheet,
    input: 'Ridgeline enquiry.csv',
    output: 'Draft quote',
    title: 'Three lines in.',
    emphasis: 'One quote out.',
    copy: 'Ridgeline asks for “B curve, 32 amp breakers”. Minori matches the description to the right variant. Growmax prices 16 at $8.70 each. Your rep reviews the draft before it goes out.',
    steps: ['Read the enquiry', 'Match the catalogue', 'Apply account prices', 'Review the draft'],
    source: [
      ['2.5 mm² wiring, 100 m rolls', '4'],
      ['B curve, 32 amp breakers', '16'],
      ['Weatherproof boxes, IP66', '12'],
    ],
    result: exampleLines.map(
      (line) =>
        [line.item, line.quantity + ' × ' + sampleUSD(line.unitCents), sampleUSD(line.lineCents)] as const,
    ),
    context: 'Ridgeline Construction',
    ending: 'Quote subtotal',
    value: sampleUSD(subtotalCents),
    note: 'Ready for review · Unsent',
    task: 'enquiry',
    cta: 'Try a quote',
    detail: '/ai-quoting',
    link: 'How AI quoting works',
  },
  reorder: {
    label: 'Scheduled reorder check',
    Icon: CalendarClock,
    input: 'Every Monday · 08:00',
    output: 'Reorder review',
    title: 'Monday, 8am.',
    emphasis: 'Who’s overdue?',
    copy: 'Give Minori a weekly job. Compare the gaps between repeat orders and flag accounts that have gone quiet. Your rep sees the last purchase and a reason to call.',
    steps: ['Run the weekly check', 'Read recent orders', 'Calculate the interval', 'Flag the account'],
    source: [
      ['8 Jan · Cable reels', '10'],
      ['5 Feb · Cable reels', '12'],
      ['5 Mar · Cable reels', '10'],
    ],
    result: [
      ['Usual interval', '3 orders', '28 days'],
      ['Last order', '5 March', '10 reels'],
      ['Next expected order', 'As of 16 April', '2 April'],
    ],
    context: 'Northline Electrical',
    ending: 'Past usual date',
    value: '14 days',
    note: 'Rep to review · No order placed',
    task: 'reorder',
    cta: 'Explore reorders',
    detail: '/ai-teammates/sales',
    link: 'Meet your sales teammate',
  },
  supply: {
    label: 'Stock planning',
    Icon: Layers3,
    input: 'Main warehouse',
    output: 'Supply check',
    title: 'Before you buy',
    emphasis: 'more stock.',
    copy: 'Minori checks reserved stock and incoming purchases against demand. Your buyer can see exactly how many reels are still missing before raising a purchase order.',
    steps: ['Read on-hand stock', 'Subtract reservations', 'Include incoming stock', 'Check the shortfall'],
    source: [
      ['On hand', '32'],
      ['Reserved for orders', '24'],
      ['Due in before Friday', '10'],
    ],
    result: [
      ['Available today', '32 − 24', '8 reels'],
      ['Expected by Friday', '8 + 10', '18 reels'],
      ['New request', 'Due Friday', '25 reels'],
    ],
    context: 'Twin & earth · 100 m reels',
    ending: 'Still needed',
    value: '7 reels',
    note: 'Buyer to review · No PO placed',
    task: 'supply',
    cta: 'Try a stock check',
    detail: '/ai-teammates/operations',
    link: 'Explore operations',
  },
  basket: {
    label: 'Buyer approvals',
    Icon: ShoppingBasket,
    input: 'Repeat order',
    output: 'Buyer’s basket',
    title: 'A repeat order.',
    emphasis: 'One approval.',
    copy: 'The buyer brings back a previous order. Growmax checks current account prices and routes a basket above the buyer’s limit to the right approver.',
    steps: ['Open a past order', 'Refill the basket', 'Check today’s prices', 'Apply the spending limit'],
    source: [
      ['Cable · 100 m', '4'],
      ['Type B breakers', '16'],
      ['IP66 junction boxes', '12'],
    ],
    result: [
      ['Twin & earth · 100 m', '4 × $108.00', '$432.00'],
      ['Type B breaker · 32 A', '16 × $8.70', '$139.20'],
      ['IP66 box · 100 × 100 mm', '12 × $3.60', '$43.20'],
    ],
    context: 'Ridgeline · $500 approval limit',
    ending: 'Basket subtotal',
    value: sampleUSD(subtotalCents),
    note: 'Above the limit · Approval required',
    task: 'order',
    cta: 'Explore an order',
    detail: '/b2b-ecommerce#approval',
    link: 'See buyer approvals',
  },
} as const
export type StoryKey = keyof typeof cases
const schedule = [1200, 1575, 1650, 3000]

export function Walkthrough({ story = 'enquiry', home = false }: { story?: StoryKey; home?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const [step, set] = useState(0)
  const [paused, pause] = useState(false)
  const [visible, show] = useState(false)
  const [ready, start] = useState(false)
  const item = cases[story]
  const { Icon } = item
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const adjust = () => {
      if (motion.matches) {
        set(3)
        pause(true)
      }
    }
    adjust()
    let onscreen = false
    const sync = () => show(onscreen && !document.hidden)
    const observer = new IntersectionObserver(
      ([entry]) => {
        onscreen = entry.isIntersecting
        sync()
      },
      { threshold: 0.14 },
    )
    observer.observe(ref.current!)
    document.addEventListener('visibilitychange', sync)
    motion.addEventListener('change', adjust)
    start(true)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      motion.removeEventListener('change', adjust)
    }
  }, [])
  const playing = ready && visible && !paused
  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => set((s) => (s + 1) % 4), schedule[step])
    return () => window.clearTimeout(timer)
  }, [step, playing])
  const id = 'watch-' + story
  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={id + '-title'}
      className={'gm-film shell gm-film-' + story}
      data-step={step}
      data-play={playing}
    >
      <div className="gm-script">
        <div className="gm-eyebrow">
          {story === 'basket' ? <Icon size={18} /> : <Mark />}
          {item.label}
        </div>
        <h2 id={id + '-title'}>
          {item.title} <em>{item.emphasis}</em>
        </h2>
        <p>{item.copy}</p>
        <div className="gm-chapters" aria-label="Walkthrough steps">
          {item.steps.map((s, i) => (
            <button
              type="button"
              aria-pressed={i === step}
              key={s}
              onClick={() => {
                pause(true)
                set(i)
              }}
            >
              <span>{i < step ? <Check size={14} /> : i + 1}</span>
              {s}
            </button>
          ))}
        </div>
        <a className="gm-detail" href={home ? item.detail : workflow(item.task)}>
          {home ? item.link : item.cta} <ArrowRight size={16} />
        </a>
      </div>
      <div className="gm-stage">
        <div className="gm-toolbar">
          <span>Example workspace</span>
          <div>
            <button
              type="button"
              aria-label={paused ? 'Play walkthrough' : 'Pause walkthrough'}
              onClick={() => pause((p) => !p)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
            <button
              type="button"
              aria-label="Replay walkthrough"
              onClick={() => {
                set(0)
                pause(false)
              }}
            >
              <RotateCcw />
            </button>
          </div>
        </div>
        <div className="gm-paper gm-input">
          <div className="gm-paper-title">
            <Icon size={18} />
            {item.input}
          </div>
          {item.source.map(([label, qty], i) => (
            <div className="gm-row" key={label} style={{ animationDelay: i * 210 + 'ms' }}>
              <span>{label}</span>
              <strong>{qty}</strong>
            </div>
          ))}
        </div>
        <div className="gm-paper gm-output">
          <div className="gm-paper-title">
            {story === 'basket' ? <ShoppingBasket size={18} /> : <Mark />}
            {item.output} <small>{step === 3 ? 'Review' : step + 1 + ' / 4'}</small>
          </div>
          <div className="gm-context">{item.context}</div>
          {item.result.map(([label, unit, total], i) => (
            <div className="gm-row" key={label}>
              <span style={{ animationDelay: i * 190 + 'ms' }}>
                {label}
                <small>{unit}</small>
              </span>
              <strong style={{ animationDelay: i * 190 + 'ms' }}>{total}</strong>
            </div>
          ))}
          <div className="gm-end">
            <div>
              {item.ending}
              <strong>{item.value}</strong>
            </div>
            <span>
              <Check size={14} />
              {item.note}
            </span>
          </div>
        </div>
        <div className="gm-now">
          <span key={step}>{item.steps[step]}</span>
          <div>
            {item.steps.map((s, i) => (
              <i
                key={s}
                className={i < step ? 'done' : i === step ? 'now' : ''}
                style={{ animationDuration: schedule[i] + 'ms' }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
