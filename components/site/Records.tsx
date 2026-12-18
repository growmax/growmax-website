'use client'
import { useState, useRef, useEffect } from 'react'
import { Box, FileText, ShoppingBag, ReceiptText, ArrowUpRight, X, ArrowRight } from 'lucide-react'
import { connectFrame, previewOrigin } from '@/lib/site/visit'
const records = [
  {
    label: 'Catalogue',
    path: '/products',
    task: 'Compare selling prices and stock, then open a product to inspect its details.',
    Icon: Box,
  },
  {
    label: 'Quotation',
    path: '/quotes/071f87e5-29e6-443e-a074-28ddd88f1aad',
    task: 'See the quoted lines, payment terms, validity date and total for Ridgeline.',
    Icon: FileText,
  },
  {
    label: 'Sales order',
    path: '/orders/sales/b3d7bdfe-3a59-4aef-b12a-47f617f9f688',
    task: 'Open the order and review what has been fulfilled and invoiced.',
    Icon: ShoppingBag,
  },
  {
    label: 'Invoices',
    path: '/invoices/sales',
    task: 'Find a partially paid invoice and compare the total with the outstanding balance.',
    Icon: ReceiptText,
  },
]
export function Records() {
  const [index, select] = useState<number | null>(null)
  const modal = useRef<HTMLDialogElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [unavailable, setUnavailable] = useState(false)
  useEffect(() => {
    function message(e: MessageEvent) {
      if (!frame.current || e.origin !== previewOrigin || e.source !== frame.current.contentWindow) return
      if (e.data?.action === 'enquiry') location.assign('/#try-enquiry')
      if (e.data?.exit) modal.current?.close()
      if (e.data?.expired) setUnavailable(true)
      if (e.data?.growmaxReady) connectFrame(frame.current, e).catch(() => setUnavailable(true))
    }
    window.addEventListener('message', message)
    return () => window.removeEventListener('message', message)
  }, [])
  const current = records[index ?? 0]
  function show(i: number) {
    setUnavailable(false)
    select(i)
    if (!modal.current?.open) modal.current?.showModal()
  }
  return (
    <section className="shell real-records" id="records">
      <div>
        <h2>Inside Growmax</h2>
        <p>Explore Northline’s fictional records in the live application.</p>
      </div>
      <div className="record-tabs">
        {records.map(({ Icon, label }, i) => (
          <button key={label} onClick={() => show(i)}>
            <Icon />
            <span>{label}</span>
            <ArrowUpRight />
          </button>
        ))}
      </div>
      <dialog
        className="inspect"
        ref={modal}
        onClose={() => select(null)}
        aria-label="Explore Growmax records"
      >
        <div>
          <img src="/logo-color.png" alt="Growmax" />
          <strong>Sample workspace</strong>
          <button aria-label="Close workspace" onClick={() => modal.current?.close()}>
            <X />
          </button>
        </div>
        <div role="group" aria-label="Choose a record">
          {records.map(({ label }, i) => (
            <button key={i} onClick={() => show(i)} aria-pressed={index === i}>
              {label}
            </button>
          ))}
          <a href={'/#try-' + ['products', 'quote', 'order', 'invoice'][index ?? 0]}>
            Open app <ArrowUpRight />
          </a>
        </div>
        <p>{current.task} Nothing is sent to customers.</p>
        {unavailable && (
          <p>
            Couldn’t open your private workspace. <a href="/#try-overview">Start again in Growmax</a>
          </p>
        )}
        {!unavailable && index !== null && (
          <iframe
            name="growmax-live"
            key={current.path}
            ref={frame}
            sandbox="allow-scripts allow-same-origin allow-forms allow-downloads"
            title={'Growmax ' + current.label}
            src={previewOrigin + current.path}
            referrerPolicy="no-referrer"
          />
        )}
      </dialog>
    </section>
  )
}
