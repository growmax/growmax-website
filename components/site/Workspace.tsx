'use client'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  LayoutGrid,
  ShoppingBag,
  Users,
  UploadCloud,
} from 'lucide-react'
import { previewOrigin, type RecordLink } from '@/lib/site/enquiry'
import Enquiry from './Enquiry'
import { Mark } from './Mark'

const urls: Record<string, string> = {
  overview: '/dashboard',
  draft: '/quotes/db275140-befb-4f7f-9116-7a060c608998',
  customer: '/partners/customers/51617a36-ce69-4386-a01e-22826ce6532c',
  quote: '/quotes/071f87e5-29e6-443e-a074-28ddd88f1aad',
  order: '/orders/sales/b3d7bdfe-3a59-4aef-b12a-47f617f9f688',
  minori: '/minori',
  products: '/products',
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
  const [view, setView] = useState(initial),
    [url, setUrl] = useState(urls[initial] || '/dashboard'),
    [active, setActive] = useState('/dashboard')
  const [left, setLeft] = useState<number | null>(null),
    [record, setRecord] = useState<RecordLink>()
  const frame = useRef<HTMLIFrameElement>(null),
    section = useRef<HTMLElement>(null)
  function go(destination: string, path?: string) {
    const idea = ideas.includes(destination) ? destination : ''
    const key = idea ? 'minori' : destination
    if (key !== 'enquiry' && !Object.hasOwn(urls, key)) return
    setView(key === 'draft' ? 'quote' : key)
    if (key !== 'enquiry') {
      const next = path || urls[key]
      if (idea && active === '/minori' && frame.current?.contentWindow)
        frame.current.contentWindow.postMessage({ idea }, previewOrigin)
      else if (frame.current && active !== next && url.split('#')[0] === next)
        frame.current.src = previewOrigin + next + (idea ? '#' + idea : '')
      else setUrl(next + (idea ? '#' + idea : ''))
      setActive(next)
    }
    requestAnimationFrame(() => section.current?.scrollIntoView({ block: 'start' }))
  }
  useEffect(() => {
    function message(e: MessageEvent) {
      if (e.origin !== previewOrigin || e.source !== frame.current?.contentWindow) return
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
  }, [])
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
  }, [])
  return (
    <section className="arc shell" ref={section} id="workspace" aria-label="Interactive Growmax workspace">
      <div className="tools">
        <div className="live">
          <i />
          <span>Live workspace</span>
        </div>
        <div className="tabs" role="group" aria-label="Explore Growmax">
          {tabs.map(([key, label, Icon]) => (
            <button
              key={key}
              aria-current={view === key ? 'page' : undefined}
              onClick={() => go(key, key === 'quote' && record ? '/quotes/' + record.id : undefined)}
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>
        <a
          id="open"
          href={previewOrigin + active}
          target="_blank"
          rel="noopener"
          aria-label="Open Growmax in a new tab"
        >
          <span>Open app</span>
          <ArrowUpRight />
        </a>
      </div>
      <div hidden={view !== 'enquiry'}>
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
          <button onClick={() => go('enquiry')}>
            New enquiry <ArrowRight />
          </button>
        </div>
      )}
      <div className="frame" hidden={view === 'enquiry'}>
        <iframe
          name="growmax-live"
          ref={frame}
          src={previewOrigin + url}
          title="Growmax — Northline sample workspace"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="under">
        <span>Northline is a fictional distributor. Nothing goes to customers.</span>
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
