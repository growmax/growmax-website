'use client'
import { useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  Download,
  FileSpreadsheet,
  UploadCloud,
  RefreshCw,
  LoaderCircle,
} from 'lucide-react'
import {
  checkFile,
  readEnquiry,
  combine,
  quoteRequest,
  type Reading,
  type Match,
  type Review,
  type RecordLink,
} from '@/lib/site/enquiry'
import { Mark } from './Mark'
const buyer = 'Ridgeline Construction Group'
type Props = {
  onCreated: (record: RecordLink) => void
  onBalance: (left: number) => void
  left: number | null
}
export default function Enquiry({ onCreated, onBalance, left }: Props) {
  const [file, select] = useState<File>()
  const [reading, show] = useState<Reading>()
  const [review, price] = useState<Review>()
  const [error, warn] = useState(''),
    [working, busy] = useState('')
  const [drag, highlight] = useState(false)
  const input = useRef<HTMLInputElement>(null),
    lock = useRef(false)
  const ready = !!reading?.lines.every((l) => l.sku && Number.isInteger(l.qty) && l.qty > 0 && l.qty < 10000)
  async function run(stage: string, job: () => Promise<void>) {
    if (lock.current) return
    lock.current = true
    warn('')
    busy(stage)
    try {
      await job()
    } catch (e) {
      warn(
        e instanceof Error && !(e instanceof TypeError) && e.name !== 'TimeoutError'
          ? e.message
          : 'The local workspace did not respond. Check the Quotes tab before retrying a save.',
      )
    } finally {
      lock.current = false
      busy('')
    }
  }
  function reset() {
    warn('')
    price(undefined)
    show(undefined)
    select(undefined)
  }
  function choose(f: File) {
    if (lock.current) return
    reset()
    try {
      checkFile(f)
      select(f)
    } catch (e) {
      warn((e as Error).message)
    }
  }
  async function refresh(lines: Match[]) {
    const list = combine(lines)
    const value = await quoteRequest<Review>(list)
    price(value)
  }
  function read(sample = false) {
    run('Minori is reading the buyer’s list and checking the catalogue…', async () => {
      let f = file
      if (sample) {
        const coded = left === 0
        const res = await fetch(coded ? '/ridgeline-codes.csv' : '/ridgeline-enquiry.xlsx')
        if (!res.ok) throw Error('Could not open the sample enquiry.')
        f = new File([await res.blob()], coded ? 'Ridgeline codes.csv' : 'Ridgeline enquiry.xlsx')
        select(f)
      }
      if (!f) return
      const parsed = await readEnquiry(f)
      show(parsed)
      onBalance(parsed.remaining)
      if (parsed.lines.every((l) => l.sku && l.qty)) {
        busy('Growmax is calculating catalogue prices…')
        await refresh(parsed.lines)
      }
    })
  }
  function change(i: number, patch: Partial<Match>) {
    if (!reading) return
    price(undefined)
    warn('')
    show({
      ...reading,
      lines: reading.lines.map((l, j) => (j === i ? { ...l, ...patch, reason: 'Edited by you' } : l)),
    })
  }
  function save() {
    if (!review || !reading) return
    run('Creating the draft in Growmax…', async () => {
      const result = await quoteRequest<{ record: RecordLink }>(combine(reading.lines), review.key)
      reset()
      onCreated(result.record)
    })
  }
  const stage = reading ? 1 : 0
  return (
    <div className="enquiry" aria-busy={!!working}>
      <div className="progress">
        {['Enquiry list', 'Minori review', 'Draft quote'].map((label, i) => (
          <span key={label} className={i === stage ? 'current' : ''}>
            <b>{i < stage ? <Check /> : i + 1}</b>
            {label}
          </span>
        ))}
      </div>
      {!reading ? (
        <div className="upload-grid">
          <div className="brief">
            <div className="eyebrow">{buyer}</div>
            <h2>
              From buyer’s words
              <br />
              to <em>priced quote.</em>
            </h2>
            <p>
              “We need 16 B curve 32 amp breakers.” Give Minori the buyer’s list. Check the suggested
              products, quantities and prices before you save.
            </p>
            <button className="solid" disabled={!!working} onClick={() => read(true)}>
              <Mark />
              {left === 0 ? 'Try the coded sample' : 'Use sample enquiry'}
              <ArrowRight />
            </button>
            <div className="samples">
              <a download href="/ridgeline-enquiry.csv">
                <Download />
                Sample CSV
              </a>
              <a download href="/ridgeline-enquiry.xlsx">
                <Download />
                Sample Excel
              </a>
              <a download href="/ridgeline-enquiry.pdf">
                <Download />
                Sample PDF
              </a>
            </div>
          </div>
          <div
            className={'drop' + (drag ? ' dragging' : '')}
            onDragOver={(e) => {
              e.preventDefault()
              highlight(true)
            }}
            onDragLeave={() => highlight(false)}
            onDrop={(e) => {
              e.preventDefault()
              highlight(false)
              if (e.dataTransfer.files[0]) choose(e.dataTransfer.files[0])
            }}
          >
            {working ? (
              <div className="reading-icon">
                <Mark />
              </div>
            ) : file ? (
              <FileSpreadsheet className="uploaded-icon" />
            ) : (
              <img src="/always/doc.webp" alt="" />
            )}
            <h3>{working ? 'Preparing your quote…' : file?.name || 'Drop an enquiry list here'}</h3>
            {file ? (
              <>
                <p>
                  {left === 0
                    ? 'Only lists with exact codes can run after the AI allowance is used.'
                    : 'One Minori message to interpret descriptions.'}
                </p>
                <button className="solid" disabled={!!working} onClick={() => read()}>
                  Read with Minori <ArrowRight />
                </button>
                <button className="textlink" disabled={!!working} onClick={reset}>
                  Change file
                </button>
              </>
            ) : (
              <>
                <p>
                  Upload a CSV, Excel or text PDF with descriptions and quantities, or a text file with one
                  item per line. No SKU required.
                </p>
                <button className="outline" disabled={!!working} onClick={() => input.current?.click()}>
                  <UploadCloud />
                  Choose file
                </button>
              </>
            )}
            <input
              type="file"
              ref={input}
              hidden
              disabled={!!working}
              aria-label="Enquiry file"
              accept=".csv,.xlsx,.txt,.pdf"
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f) choose(f)
                e.target.value = ''
              }}
            />
          </div>
        </div>
      ) : (
        <div className="review">
          <div className="row apart">
            <div>
              <div className="eyebrow">
                <Mark /> {reading.used ? 'Minori prepared this quote for' : 'Prepared for'}
              </div>
              <h2>{buyer}</h2>
            </div>
            <button disabled={!!working} onClick={reset}>
              Change file
            </button>
          </div>
          <div className="fileinfo">
            <FileSpreadsheet />
            <span>{file?.name}</span>
            <small>{ready ? reading.lines.length + ' lines to review' : 'Check flagged lines'}</small>
          </div>
          <div className="line-map">
            <div className="match-head">
              <span>Buyer’s request</span>
              <span>Growmax catalogue</span>
              <span>Qty</span>
              <span>Unit price</span>
            </div>
            {reading.lines.map((l, i) => {
              const product = review?.items.find((p) => p.sku === l.sku)
              return (
                <div className="match-row" key={i}>
                  <div>
                    {l.label}
                    <small>{l.reason}</small>
                  </div>
                  <label>
                    <span>Catalogue item</span>
                    <select
                      aria-label={'Product for item ' + (i + 1)}
                      disabled={!!working}
                      value={l.sku}
                      aria-invalid={!l.sku}
                      onChange={(e) => change(i, { sku: e.target.value })}
                    >
                      <option value="">Choose a product…</option>
                      {reading.choices.map((c) => (
                        <option value={c.sku} key={c.sku}>
                          {c.name} · {c.sku}
                        </option>
                      ))}
                    </select>
                    <small>{l.sku || 'No safe match'}</small>
                  </label>
                  <label>
                    <span>Qty</span>
                    <input
                      aria-label={'Quantity for item ' + (i + 1)}
                      type="number"
                      disabled={!!working}
                      min="1"
                      max="9999"
                      value={l.qty || ''}
                      onChange={(e) => change(i, { qty: Number(e.target.value) })}
                    />
                  </label>
                  <div>
                    <span>Unit price</span>
                    {product ? '$' + Number(product.price).toFixed(2) : '—'}
                  </div>
                </div>
              )
            })}
          </div>
          {review && review.items.length < reading.lines.length && (
            <p>Repeated items are combined for pricing and saved as a single line per product.</p>
          )}
          <div className="quote-footer">
            <span>USD · Net 30 · Valid for 14 days</span>
            <strong>
              {review ? 'Total $' + review.total : ready ? 'Prices need updating' : 'Review required'}
            </strong>
          </div>
          <div className="quote-footer">
            <p>Check each suggestion and selling unit. Saving creates an unsent draft in Northline.</p>
            {review ? (
              <button className="solid" disabled={!!working} onClick={save}>
                Create draft quote <ArrowRight />
              </button>
            ) : (
              <button
                className="solid"
                disabled={!!working || !ready}
                onClick={() => run('Updating prices…', () => refresh(reading.lines))}
              >
                Update prices <RefreshCw />
              </button>
            )}
          </div>
        </div>
      )}
      {working && (
        <p role="status" className="read-status">
          <LoaderCircle /> {working}
        </p>
      )}
      {error && (
        <div className="form-error" role="alert">
          {error}
        </div>
      )}
      {!reading && (
        <p className="disclosure">
          Use fictional data only. Minori reads this file locally. A description list, including the sample,
          uses one preview message. Exact SKU lists use none. One sheet, up to 25 items and 500 KB.
        </p>
      )}
    </div>
  )
}
