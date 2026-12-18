'use client'
import { useState, useRef } from 'react'
import { Box, FileText, ShoppingBag, ReceiptText, ArrowUpRight, X, ArrowRight } from 'lucide-react'
import { previewOrigin } from '@/lib/site/enquiry'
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
  const current = records[index ?? 0]
  function show(i: number) {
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
          <a href={previewOrigin + current.path} target="_blank" rel="noopener">
            Open app <ArrowUpRight />
          </a>
        </div>
        <p>{current.task} Any changes stay in the local demo.</p>
        {index !== null && (
          <iframe
            name="growmax-live"
            key={current.path}
            title={'Growmax ' + current.label}
            src={previewOrigin + current.path}
            referrerPolicy="no-referrer"
          />
        )}
      </dialog>
    </section>
  )
}
