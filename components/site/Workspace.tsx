'use client'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  FileSpreadsheet,
  Pause,
  Play,
  CheckCircle2,
  FileText,
  LayoutGrid,
  ShoppingBag,
  Users,
  UploadCloud,
} from 'lucide-react'
import type { RecordLink } from '@/lib/site/enquiry'
import { connectFrame, previewOrigin, forgetVisit } from '@/lib/site/visit'
import { localWorkspace } from '@/lib/site/workflow'
import './Workspace.css'
import Enquiry from './Enquiry'
import { Signup } from './Signup'
import { Mark } from './Mark'

const urls: Record<string, string> = {
  overview: '/dashboard',
  draft: '/quotes/db275140-befb-4f7f-9116-7a060c608998',
  customer: '/partners/customers/51617a36-ce69-4386-a01e-22826ce6532c',
  quote: '/quotes/071f87e5-29e6-443e-a074-28ddd88f1aad',
  order: '/orders/sales/b3d7bdfe-3a59-4aef-b12a-47f617f9f688',
  minori: '/minori',
  products: '/products',
  invoice: '/invoices/sales',
  payment: '/invoices/sales',
}
const ideas = ['reorder', 'quiet', 'supply', 'orders', 'stock', 'attention']
const tabs = [
  ['enquiry', 'Enquiry', UploadCloud],
  ['overview', 'Overview', LayoutGrid],
  ['minori', 'Minori', Mark],
  ['customer', 'Buyers', Users],
  ['quote', 'Quotes', FileText],
  ['order', 'Orders', ShoppingBag],
] as const
export function Workspace({ initial = 'overview' }: { initial?: string }) {
  const [view, setView] = useState(initial === 'draft' ? 'quote' : initial),
    [url, setUrl] = useState(urls[initial] || '/dashboard'),
    [active, setActive] = useState(urls[initial] || '/dashboard')
  const [near, setNear] = useState(false),
    [visible, setVisible] = useState(false)
  const [expanded, expand] = useState(false),
    [ready, setReady] = useState(false)
  const [problem, setProblem] = useState(''),
    [attempt, retry] = useState(0)
  const [phase, setPhase] = useState(0),
    [paused, setPaused] = useState(false)
  const [expires, setExpires] = useState<number>()
  const intro = useRef<HTMLDivElement>(null)
  const story = initial === 'draft' && active === urls.draft && view === 'quote'
  const [left, setLeft] = useState<number | null>(null),
    [record, setRecord] = useState<RecordLink>()
  const frame = useRef<HTMLIFrameElement>(null),
    section = useRef<HTMLElement>(null)
  function go(destination: string, path?: string) {
    setPaused(true)
    setPhase(3)
    setNear(true)
    const idea = ideas.includes(destination) ? destination : ''
    const key = idea ? 'minori' : destination
    if (key !== 'enquiry' && !Object.hasOwn(urls, key)) return
    setView(key === 'draft' ? 'quote' : key)
    if (key !== 'enquiry' && (path || urls[key]) !== active) setReady(false)
    if (key !== 'enquiry') {
      const next = path || urls[key]
      if (idea && active === '/minori' && frame.current?.contentWindow)
        frame.current.contentWindow.postMessage({ idea }, previewOrigin)
      else if (frame.current && active !== next && url.split('#')[0] === next)
        frame.current.src = previewOrigin + next + (idea ? '#' + idea : '')
      else setUrl(next + (idea ? '#' + idea : ''))
      setActive(next)
    }
    if (!expanded)
      requestAnimationFrame(() =>
        section.current?.querySelector('.tools')?.scrollIntoView({
          block: 'start',
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        }),
      )
  }
  useEffect(() => {
    function message(e: MessageEvent) {
      if (e.origin !== previewOrigin || e.source !== frame.current?.contentWindow) return
      if (e.data?.growmaxReady && frame.current) {
        connectFrame(frame.current, e)
          .then(setExpires)
          .catch(() => setProblem('Growmax couldn’t open a private session.'))
      }
      if (e.data?.loaded) {
        setReady(true)
        setProblem('')
      }
      if (e.data?.interaction) {
        setPaused(true)
        setPhase(3)
      }
      if (e.data?.exit) expand(false)
      if (e.data?.action === 'enquiry') {
        setPaused(true)
        setView('enquiry')
        requestAnimationFrame(() =>
          section.current?.querySelector('.tools')?.scrollIntoView({ block: 'start' }),
        )
      }
      if (e.data?.expired) setProblem('Your 30-minute visit has ended. Start again with fresh sample data.')
      const path = e.data?.record
      if (typeof path === 'string' && /^\/[A-Za-z0-9_-][A-Za-z0-9_/-]*$/.test(path)) {
        setActive(path)
        setView((v) =>
          v === 'enquiry'
            ? 'enquiry'
            : path.startsWith('/quotes')
              ? 'quote'
              : path.startsWith('/orders')
                ? 'order'
                : path.startsWith('/partners')
                  ? 'customer'
                  : path.startsWith('/minori')
                    ? 'minori'
                    : path === '/dashboard'
                      ? 'overview'
                      : 'products',
        )
      }
      if (Number.isInteger(e.data?.balance)) setLeft(e.data.balance)
    }
    const el = frame.current
    const resize = new ResizeObserver(() => {
      if (!el?.parentElement) return
      const w = el.parentElement.clientWidth
      const ratio = w >= 780 && w < 1130 ? Math.max(0.78, w / 1130) : 1
      el.style.width = el.style.height = 100 / ratio + '%'
      el.style.transform = 'scale(' + ratio + ')'
    })
    if (el?.parentElement) resize.observe(el.parentElement)
    addEventListener('message', message)
    return () => {
      resize.disconnect()
      removeEventListener('message', message)
    }
  }, [attempt])
  useEffect(() => {
    const container = section.current,
      top = intro.current
    if (!container || !top) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const reduce = () => {
      if (motion.matches) {
        setPaused(true)
        setPhase(3)
      }
    }
    reduce()
    motion.addEventListener('change', reduce)
    const warm = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true)
          warm.disconnect()
        }
      },
      { rootMargin: '450px 0px' },
    )
    const watch = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.38 })
    warm.observe(container)
    watch.observe(top)
    const hidden = () => {
      if (document.hidden) setPaused(true)
    }
    document.addEventListener('visibilitychange', hidden)
    return () => {
      warm.disconnect()
      watch.disconnect()
      motion.removeEventListener('change', reduce)
      document.removeEventListener('visibilitychange', hidden)
    }
  }, [])
  useEffect(() => {
    if (!ready || !story) return
    if (phase === 1 || paused || !visible)
      frame.current?.contentWindow?.postMessage(
        { demoMotion: phase === 1 && visible && !paused ? 'match' : 'stop' },
        previewOrigin,
      )
  }, [phase, visible, ready, paused, story])
  useEffect(() => {
    if (!ready || paused || !visible || !story || phase >= 3) return
    const tick = setTimeout(() => setPhase((p) => p + 1), 2050)
    return () => clearTimeout(tick)
  }, [ready, visible, story, phase, paused])
  useEffect(() => {
    if (!near || ready || !url || view === 'enquiry') return
    const t = setTimeout(() => setProblem('The live workspace is taking longer than usual to open.'), 29000)
    return () => clearTimeout(t)
  }, [near, url, view, ready, attempt])
  useEffect(() => {
    if (!expires) return
    const t = setTimeout(
      () => setProblem('Your 30-minute visit has ended. Start again with fresh sample data.'),
      Math.max(0, expires - Date.now()),
    )
    return () => clearTimeout(t)
  }, [expires])
  useEffect(() => {
    if (!expanded) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') expand(false)
    }
    addEventListener('keydown', esc)
    return () => {
      document.body.style.overflow = prev
      removeEventListener('keydown', esc)
    }
  }, [expanded])
  useEffect(() => {
    function click(e: MouseEvent) {
      const a = (e.target as Element).closest('a')
      if (!a || a.pathname !== location.pathname || !a.hash.startsWith('#try-') || e.metaKey || e.ctrlKey)
        return
      e.preventDefault()
      go(a.hash.slice(5))
    }
    function followHash() {
      if (location.hash.startsWith('#try-')) go(location.hash.slice(5))
    }
    document.addEventListener('click', click)
    window.addEventListener('hashchange', followHash)
    return () => {
      document.removeEventListener('click', click)
      window.removeEventListener('hashchange', followHash)
    }
  })
  useEffect(() => {
    if (location.hash.startsWith('#try-')) go(location.hash.slice(5))
    if (location.hash === '#product-quote') go('draft')
    if (location.hash === '#product-overview') go('overview')
    if (location.hash === '#product-order') go('order')
  }, [])
  return (
    <section
      className={'arc shell real-app' + (expanded ? ' full-app' : '')}
      ref={section}
      id="workspace"
      aria-label="Interactive Growmax workspace"
    >
      <div className="gm-app-intro" ref={intro}>
        <div className="gm-app-label">
          <i />
          Interactive demo <span>·</span> Fictional data
        </div>
        <div className="gm-app-title">
          <div>
            <h2>
              This is the real <em>Growmax app.</em>
            </h2>
            <p>Explore Northline’s records, ask Minori a question or turn an enquiry into a private draft.</p>
          </div>
          <button className="solid" onClick={() => go(view === 'enquiry' ? 'overview' : 'enquiry')}>
            {view === 'enquiry' ? 'Open the dashboard' : 'Try an enquiry'} <ArrowRight />
          </button>
        </div>
        {initial === 'draft' && (
          <div
            className="gm-proof"
            hidden={!story}
            data-phase={phase}
            data-playing={ready && visible && !paused}
          >
            <button onClick={() => go('enquiry')}>
              <FileSpreadsheet />
              <span>Ridgeline.xlsx</span>
            </button>
            <i />
            <button aria-label="3 items matched. Open the Growmax catalogue" onClick={() => go('products')}>
              <Mark />
              <span>3 items matched</span>
            </button>
            <i />
            <button onClick={() => go('draft')}>
              <FileText />
              <span>$614.40 draft</span>
            </button>
            <button
              className="gm-motion"
              aria-label={
                phase === 3 ? 'Replay quote steps' : paused ? 'Play quote steps' : 'Pause quote steps'
              }
              onClick={() => {
                if (phase === 3) {
                  setPhase(0)
                  setPaused(false)
                } else setPaused(!paused)
              }}
            >
              {phase === 3 ? <RotateCcw /> : paused ? <Play /> : <Pause />}
            </button>
          </div>
        )}
      </div>
      <div className="tools">
        <div className="live">
          <i />
          <span>{problem ? 'Paused' : ready ? 'Live workspace' : 'Growmax'}</span>
        </div>
        <div className="tabs" role="group" aria-label="Explore Growmax">
          {tabs.map(([key, label, Icon]) => (
            <button
              key={key}
              aria-current={view === key ? 'page' : undefined}
              onClick={() =>
                go(key, key === 'quote' ? (record ? '/quotes/' + record.id : urls.draft) : undefined)
              }
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>
        <button
          id="open"
          aria-label={expanded ? 'Exit full screen' : 'Expand Growmax'}
          onClick={() => {
            expand(!expanded)
            setPaused(true)
          }}
        >
          <span>{expanded ? 'Exit' : 'Expand'}</span>
          {expanded ? <Minimize2 /> : <Maximize2 />}
        </button>
      </div>
      {problem && (
        <div className="gm-retry" role="status">
          <p>{problem}</p>
          <button
            className="solid"
            onClick={() => {
              forgetVisit()
              setExpires(undefined)
              setProblem('')
              setReady(false)
              setLeft(null)
              setRecord(undefined)
              retry((n) => n + 1)
              go('overview')
            }}
          >
            Start again <RotateCcw />
          </button>
          <Signup place="workspace_retry" className="inline-signup" label="Create a workspace" />
        </div>
      )}
      <div key={attempt} hidden={view !== 'enquiry' || !!problem}>
        <Enquiry
          left={left}
          onBalance={setLeft}
          onCreated={(newRecord) => {
            setRecord(newRecord)
            go('quote', '/quotes/' + newRecord.id)
          }}
        />
      </div>
      {record && view === 'quote' && active.endsWith(record.id) && (
        <div className="saved" role="status">
          <CheckCircle2 /> {record.quoteNumber} saved as a draft · ${Number(record.totalAmount).toFixed(2)}{' '}
          <Signup place="draft_saved" className="inline-signup" label="Sign up to quote your buyers" />
          <button onClick={() => go('enquiry')}>
            New enquiry <ArrowRight />
          </button>
        </div>
      )}
      <div className="frame" hidden={view === 'enquiry' || !!problem} aria-busy={!ready}>
        {!ready && (
          <div className="gm-opening" role="status">
            <Mark />
            {story ? 'Opening Ridgeline’s draft quote…' : 'Opening Growmax…'}
          </div>
        )}
        <iframe
          name="growmax-live"
          ref={frame}
          src={near ? previewOrigin + url : undefined}
          key={attempt}
          onLoad={() => {
            if (localWorkspace && near) setReady(true)
          }}
          sandbox="allow-scripts allow-same-origin allow-forms allow-downloads"
          title="Growmax — Northline sample workspace"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="under">
        <Signup place="workspace" className="inline-signup" label="Create your own workspace" />
        <span>
          Use fictional data only. Chats and drafts reset after 30 minutes. Nothing goes to customers.
        </span>
        <button onClick={() => go('minori')}>
          <Mark />
          {left === null ? 'Open Minori' : left + ' of 10 Minori messages left'}
          <ArrowRight />
        </button>
      </div>
    </section>
  )
}
export function Motion() {
  useEffect(() => {
    const el = document.querySelector<HTMLElement>('.minori-crossing'),
      hero = document.querySelector('.hero'),
      motion = matchMedia('(prefers-reduced-motion: reduce)')
    if (!el || !hero) return
    const move = () => {
      const p = motion.matches ? 0 : Math.max(0, Math.min(1, scrollY / (hero.clientHeight + 0.1)))
      el.style.setProperty('--run', (1 - (1 - p) ** 1.32) * 80 + '%')
    }
    move()
    addEventListener('scroll', move, { passive: true })
    motion.addEventListener('change', move)
    return () => {
      removeEventListener('scroll', move)
      motion.removeEventListener('change', move)
    }
  }, [])
  return null
}
