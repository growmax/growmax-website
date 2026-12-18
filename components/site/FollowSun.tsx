'use client'

import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  UsersRound,
  Handshake,
  Megaphone,
  SkipForward,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileSpreadsheet,
  MoonStar,
  Pause,
  Play,
  Sun,
  Sunrise,
  Sunset,
} from 'lucide-react'
import { arrival, openingLight, openings, type Opening } from '@/lib/site/arrival'
import { showWorkspace, workflow } from '@/lib/site/workflow'
import { Mark } from './Mark'
import { MinoriOnDuty } from './MinoriOnDuty'

const light = [
  { art: 'grove', name: 'Spring', Icon: Sunrise, mood: 'grove' },
  { art: 'midsummer', name: 'Summer', Icon: Sun, mood: 'midsummer' },
  { art: 'solstice', name: 'Autumn', Icon: Sunset, mood: 'solstice' },
  { art: 'frost', name: 'Winter', Icon: MoonStar, mood: 'midnight' },
] as const

// One clock drives the headline, evidence, lights and walking pace.
const speed = [2400, 2400, 2400, 2700, 2100] as const
const closing = { line: '24/7. 365 days.', detail: 'Your sales & marketing teammate', job: 'team' } as const
const buyerReview = showWorkspace ? workflow('quiet', true) : '/ai-teammates/marketing'
function season(start: number, step: number) {
  // Hold the fourth season for Minori's turn to the camera.
  return light[(start + Math.min(step, light.length - 1)) % light.length]
}
const source = '#knowledge-hub'

function actions(key: Opening) {
  const demo = showWorkspace ? '#workspace' : '#product-quote'
  const work = {
    href: demo,
    label: showWorkspace ? 'Try the real app' : 'See the quote',
  }
  const hub = { href: source, label: 'How Minori knows' }
  if (key === 'marketing')
    return [
      {
        href: buyerReview,
        label: 'Find quiet buyers',
      },
      work,
    ]
  if (key === 'knowledge') return [{ href: source, label: 'Test the rule' }, work]
  if (key === 'reorder')
    return [
      {
        href: showWorkspace ? '#try-reorder' : '#watch-reorder',
        label: showWorkspace ? 'Check reorders' : 'See the reorder',
      },
      work,
    ]
  if (key === 'commerce') return [{ href: '/b2b-ecommerce', label: 'See the store' }, work]
  if (key === 'reps') return [work, { href: '/sales-rep-app', label: 'For sales reps' }]
  if (key === 'sap') return [{ href: '/sap-integration', label: 'Explore SAP' }, work]
  return [work, hub]
}

// Stage changes follow the visitor's clock on arrival. Subsequent chapters are a
// time lapse of an example, never a progress display for a real customer job.
export function FollowSun() {
  const block = useRef<HTMLElement>(null)
  const [start, setStart] = useState(0)
  const [step, setStep] = useState(0)
  const [key, setKey] = useState<Opening>('quote')
  const [clock, setClock] = useState('')
  const [onScreen, show] = useState(false)
  const [paused, pause] = useState(false)
  const [preload, load] = useState(false)
  const [manual, setManual] = useState(false)

  useEffect(() => {
    const search = new URLSearchParams(location.search)
    const now = new Date()
    setKey(arrival(search, document.referrer, location.origin))
    setStart(openingLight(now.getHours(), search.get('start')))
    const format = new Intl.DateTimeFormat(undefined, {
      hour: '2-digit',
      minute: '2-digit',
    })
    const tick = () => setClock(format.format(new Date()))
    tick()
    const timer = window.setInterval(tick, 15000)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const preference = () => {
      const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
      setManual(reduce.matches)
      if (reduce.matches || save) pause(true)
      else load(true)
    }
    preference()
    let visible = false
    const sync = () => show(visible && !document.hidden)
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.15
        sync()
      },
      { threshold: [0, 0.15] },
    )
    observer.observe(block.current!)
    document.addEventListener('visibilitychange', sync)
    reduce.addEventListener('change', preference)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reduce.removeEventListener('change', preference)
      clearInterval(timer)
    }
  }, [])

  const scene = season(start, step)
  const index = light.indexOf(scene)
  const { Icon, name, mood } = scene
  const copy = openings[key]
  const stops = [...copy.stops, closing]
  const stop = stops[step]
  const next = () => setStep((s) => (s + 1) % stops.length)
  const [primary, secondary] = actions(key)
  const playing = onScreen && !paused
  const draft = showWorkspace ? '#try-draft' : '#product-quote'
  const input = showWorkspace ? '#try-enquiry' : '#watch-enquiry'
  const reorder = stop.job === 'reorder'
  const knowledge = stop.job === 'rule'
  const marketing = stop.job === 'marketing'
  const team = stop.job === 'team'
  const watch = showWorkspace ? '#try-reorder' : '#watch-reorder'
  const left = team
    ? ['/ai-teammates/sales', 'Sales', 'For your sales team', 'Explore repeat quotes']
    : marketing
      ? [buyerReview, 'Past buyers', 'Order history', 'Find regular buyers']
      : reorder
        ? [watch, 'Order history', 'Northline Electrical', 'See buying pattern']
        : knowledge
          ? [source, '350 m needed', 'Ridgeline Construction', 'Read the request']
          : [input, 'Enquiry.xlsx', 'Ridgeline Construction', 'See the enquiry']
  const right = team
    ? ['/ai-teammates/marketing', 'Marketing', 'For your marketing team', 'Explore win-back lists']
    : marketing
      ? [buyerReview, '60 days quiet', 'Win-back list', 'Find quiet buyers']
      : reorder
        ? [watch, '14 days late', 'Reorder opportunity', 'Review the account']
        : knowledge
          ? [source, '4 full reels', '100 m per reel', 'See the calculation']
          : [draft, 'Draft $614.40', 'Quote QT26120068', 'View draft quote']
  return (
    <section
      className="hero sun-hero"
      ref={block}
      aria-label="Growmax AI sales and commerce"
      data-mood={mood}
      data-season={name}
      data-playing={playing}
      data-travel={preload}
      data-chapter={step}
      style={{ '--chapter-time': speed[step] + 'ms' } as React.CSSProperties}
      data-opening={key}
      data-job={stop.job}
    >
      <div className="copy">
        <a className="meet" href="/minori-ai">
          <Mark />
          <span>
            Meet Minori <span aria-hidden="true">·</span> 24/7, 365 days a year
          </span>
          <ChevronRight />
        </a>
        <h1 aria-live="off">
          <span className="sun-question" key={stop.line}>
            {stop.line}
          </span>{' '}
          <em>Minori’s on it.</em>
        </h1>
        <p>{copy.text}</p>
        <div className="pair hero-buttons">
          <a className="solid" href={primary.href}>
            {primary.label}
            {primary.href.startsWith('#') ? <ArrowDown /> : <ArrowUpRight />}
          </a>
          <a className="outline" href={secondary.href}>
            {secondary.label}
            <ArrowRight />
          </a>
        </div>
      </div>
      <div className="scene">
        {light.map(
          ({ art }, i) =>
            (i === index || preload) && (
              <picture key={art}>
                <source media="(max-width:740px)" srcSet={'/always/' + art + '-mobile.webp'} />
                <img
                  className="world"
                  alt=""
                  src={'/always/' + art + '.webp'}
                  fetchPriority={index === i ? 'high' : 'low'}
                  data-current={index === i}
                />
              </picture>
            ),
        )}
        <div className="sun-air" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <i
              key={i}
              style={{
                left: (i % 2 === 0 ? 4 + i * 1.92 : 65 + i * 1.92) + '%',
                animationDelay: -(i * 0.741) + 's',
                animationDuration: 3.7 + (i % 5) * 0.63 + 's',
              }}
            />
          ))}
        </div>
        <MinoriOnDuty animate={preload} />
        {[left, right].map(([href, label, account, action], i) => {
          const Glyph = team
            ? i
              ? Megaphone
              : Handshake
            : i
              ? CheckCircle2
              : marketing
                ? UsersRound
                : reorder
                  ? CalendarClock
                  : FileSpreadsheet
          return (
            <a key={i} className={'pin ' + (i ? 'right' : 'left')} href={href}>
              <span className="callout">
                <Glyph />
                <span>{label}</span>
                <span className="peek">
                  <b>{account}</b>
                  <small>
                    {action} <ArrowRight />
                  </small>
                </span>
                <ChevronRight />
              </span>
              <span className="wire" />
            </a>
          )
        })}
      </div>
      <div className="sun-deck">
        <div className="sun-clock">
          <Clock3 aria-hidden="true" />
          <span>{clock ? clock + ' · Your time' : 'Around the clock'}</span>
        </div>
        <div className="sun-player" role="group" aria-label="Follow the sun">
          <button
            className="sun-pause"
            type="button"
            aria-label={manual ? 'Next chapter' : paused ? 'Play story' : 'Pause story'}
            onClick={() => {
              if (manual) return next()
              load(true)
              pause(!paused)
            }}
          >
            {manual ? <SkipForward /> : paused ? <Play /> : <Pause />}
          </button>
          <div className="sun-reel">
            <div className="sun-caption" aria-live="off">
              <span key={step}>
                <Mark />
                {stop.detail}
              </span>
            </div>
            <div className="sun-track">
              {stops.map(({ line, detail }, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={season(start, i).name + ' · ' + line + ' ' + detail}
                  aria-pressed={i === step}
                  className={i < step ? 'past' : ''}
                  onClick={() => {
                    pause(true)
                    setStep(i)
                  }}
                >
                  <i>
                    {i === step && (
                      <b
                        style={{ animationDuration: speed[i] + 'ms' }}
                        onAnimationEnd={() => {
                          if (playing) next()
                        }}
                      />
                    )}
                  </i>
                </button>
              ))}
            </div>
          </div>
        </div>
        <span className="sun-year">
          <Icon aria-hidden="true" />
          {name}
          <span>
            {' '}
            · {team ? 'Always on' : marketing ? 'Marketing' : knowledge ? 'Knowledge Hub preview' : 'Sales'}
          </span>
        </span>
      </div>
    </section>
  )
}
