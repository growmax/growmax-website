'use client'

import { useState } from 'react'
import { ArrowDown, ArrowRight, BookOpen, ChevronDown, FileText } from 'lucide-react'
import { Mark } from './Mark'
import { showWorkspace } from '@/lib/site/workflow'

const reelSize = 100
const price = 108

export function KnowledgeExample() {
  const [metres, change] = useState(350)
  const reels = Math.ceil(metres / reelSize)
  const extra = reels * reelSize - metres
  const [open, source] = useState(false)
  return (
    <section id="knowledge-hub" className="shell kh" aria-labelledby="knowledge-title">
      <div className="kh-intro">
        <div className="kh-brow">
          <Mark /> Minori Knowledge Hub
        </div>
        <h2 id="knowledge-title">
          Your buyer asks for {metres} m.
          <br />
          <em>You sell by the reel.</em>
        </h2>
        <p>
          Minori connects your catalogues and datasheets to the products you sell. We’re bringing those rules
          into quotes so your reps can catch the details that change a price.
        </p>
      </div>
      <div className="kh-console">
        <div className="kh-source">
          <div className="kh-top">
            <BookOpen /> Northline cable guide <small>p. 14</small>
          </div>
          <div className="kh-article">
            <div>
              <small>ELEC-1053</small>
              <h3>
                Twin &amp; earth
                <br />
                2.5 mm²
              </h3>
              <span>100 m reel</span>
            </div>
            <img
              src="/always/cable-reel.webp"
              alt="A reel of electrical cable"
              loading="lazy"
              width="250"
              height="250"
            />
          </div>
          <p>Ordering information</p>
          <blockquote>
            <mark>“Supplied in full 100 m reels only.”</mark>
          </blockquote>
          <button
            className="kh-disclosure"
            type="button"
            aria-expanded={open}
            aria-controls="rule-card"
            onClick={() => source(!open)}
          >
            <FileText /> {open ? 'Hide product rule' : 'See the rule Minori found'}
            <ChevronDown />
          </button>
          <div id="rule-card" hidden={!open}>
            <strong>Sale unit · 1 reel</strong>
            <p>
              Allow whole reels only. If the request falls between reels, show the extra length and ask the
              rep to confirm.
            </p>
          </div>
        </div>
        <div className="kh-pricing">
          <div className="kh-top">
            <Mark /> Enquiry to quote <small>Preview</small>
          </div>
          <label htmlFor="kh-length">Try a different enquiry</label>
          <div className="kh-request">
            “Can you quote <strong>{metres} m</strong> of cable?”
          </div>
          <input
            type="range"
            min="50"
            max="800"
            step="50"
            value={metres}
            id="kh-length"
            aria-valuetext={metres + ' metres'}
            onChange={(event) => change(Number(event.target.value))}
          />
          <div className="kh-lengths">
            {[50, 350, 400, 800].map((value) => (
              <button type="button" key={value} aria-pressed={value === metres} onClick={() => change(value)}>
                {value} m
              </button>
            ))}
          </div>
          <div className="kh-math" role="status">
            <div>
              <span>
                {reels} {reels === 1 ? 'reel' : 'reels'} × ${price}.00
              </span>{' '}
              <strong>${(reels * price).toFixed(2)}</strong>
            </div>
            <p data-exact={!extra}>
              <Mark />
              {extra
                ? `I’ve priced ${reels * reelSize} m. Please check the ${extra} m extra with your buyer.`
                : 'Exact length. Your draft is ready to review.'}
            </p>
          </div>
        </div>
      </div>
      <div className="kh-caption">
        <span>
          Illustrative rule · Automatic quoting from Knowledge Hub is in development.{' '}
          <a href="/ai-quoting/benchmark">See the AI quoting benchmark <ArrowRight /></a>
        </span>
        <a href={showWorkspace ? '#try-enquiry' : '#watch-enquiry'}>
          {showWorkspace ? 'Try a sample enquiry' : 'Watch a full enquiry'}{' '}
          {showWorkspace ? <ArrowRight /> : <ArrowDown />}
        </a>
      </div>
    </section>
  )
}
