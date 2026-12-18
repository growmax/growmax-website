'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { workflow, showWorkspace } from '@/lib/site/workflow'
import { Mark } from './Mark'
import { arrival, type Opening } from '@/lib/site/arrival'

const film = '/minori/the-extra-50-metres.mp4'
const chapters = [
  [0, 'The enquiry'],
  [1.75, 'The catalogue'],
  [3.21, 'Four reels'],
  [8.125, 'The extra 50 m'],
  [9.67, 'The handoff'],
] as const

type ProductIntro = { headline: string; accent: string; lead: string; href: string; cta: string }

export function MinoriFilm({ product }: { product?: ProductIntro } = {}) {
  const productPage = Boolean(product)
  const player = useRef<HTMLVideoElement>(null)
  const [topic, choose] = useState<Opening>('quote')
  const phrase =
    topic === 'assistant'
      ? ['“I can price', 'that list.”']
      : topic === 'knowledge'
        ? ['“I checked the', 'fine print.”']
        : topic === 'reorder'
          ? ['“I’ll check', 'reorders.”']
          : topic === 'commerce'
            ? ['“I’ll cover', 'the store.”']
            : topic === 'reps'
              ? ['“On a visit?', 'I’ve got it.”']
              : ['“I’ll take the', '2am shift.”']
  const [playing, play] = useState(false)
  const [seconds, time] = useState(0)
  const [muted, mute] = useState(true)
  const [ended, finish] = useState(false)
  const [clock, update] = useState('')
  const [blocked, unavailable] = useState(false)

  useEffect(() => {
    const el = player.current!
    choose(arrival(new URLSearchParams(location.search), document.referrer, location.origin))
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    // Leave the approved photograph in place on the product page until the visitor
    // presses play. The homepage character links directly to the moving story.
    let resume = !reduce.matches && !connection?.saveData && (!productPage || location.hash === '#film')
    let visible = false
    function sync() {
      if (document.hidden || !visible) {
        if (!el.paused) resume = true
        el.pause()
      } else if (resume && !el.ended) {
        resume = false
        el.play().catch(() => {})
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.3
        sync()
      },
      { threshold: [0, 0.3] },
    )
    observer.observe(el)
    function preference() {
      if (reduce.matches) {
        resume = false
        el.pause()
      }
    }
    const format = new Intl.DateTimeFormat(undefined, {
      hour: '2-digit',
      minute: '2-digit',
    })
    const tick = () => update(format.format(new Date()))
    tick()
    const timer = setInterval(tick, 15000)
    reduce.addEventListener('change', preference)
    document.addEventListener('visibilitychange', sync)
    return () => {
      clearInterval(timer)
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reduce.removeEventListener('change', preference)
      el.pause()
    }
  }, [productPage])
  function toggle() {
    const el = player.current!
    if (!el.paused) {
      el.pause()
      return
    }
    if (el.ended) el.currentTime = 0
    el.play().catch(() => {})
  }
  const label = playing ? 'Pause film' : ended ? 'Replay film' : 'Play film'
  return (
    <section className="minori-film" id="film" data-product={productPage} aria-label="Meet Minori">
      <div className="mf-grid">
        <div className="mf-intro">
          <a href={product ? '#capabilities' : '/minori-ai'} className="mf-sign">
            <Mark /> {product ? 'Minori AI' : 'Meet Minori'} <span>·</span> <i /> On duty{' '}
            {clock && <time>{clock}</time>}
          </a>
          <h1>
            {product?.headline ?? phrase[0]} <br />
            <em>{product?.accent ?? phrase[1]}</em>
          </h1>
        </div>
        <div className="mf-actions">
          <p>
            {product?.lead ??
              'Minori is your 24/7 AI sales and marketing teammate. Hand over a buyer’s list for a priced quote, or ask which regulars missed a reorder.'}
          </p>
          <div className="hero-buttons pair">
            <a
              className="solid"
              href={product?.href ?? (showWorkspace ? workflow('enquiry', true) : '#product-quote')}
            >
              {product?.cta ?? (showWorkspace ? 'Try a quote' : 'See a quote')}{' '}
              {product && !showWorkspace ? <ArrowUpRight /> : <ArrowDown />}
            </a>
            {product ? (
              <a className="mf-source" href={workflow('reorder')}>
                Spot a reorder <ArrowUpRight />
              </a>
            ) : (
              <a className="mf-source" href="#knowledge-hub">
                Why the extra 50 m? <ArrowDown />
              </a>
            )}
          </div>
        </div>
        <figure className="mf-screen">
          <button className="mf-cinema" aria-label={label} type="button" onClick={toggle} disabled={blocked}>
            <video
              ref={player}
              src={film}
              poster={product ? '/minori/desk.webp' : '/minori/opening.webp'}
              aria-describedby="film-transcript"
              width="1280"
              height="720"
              muted={muted}
              playsInline
              preload="none"
              onTimeUpdate={(e) => time(e.currentTarget.currentTime)}
              onPlaying={() => {
                play(true)
                finish(false)
              }}
              onPause={() => play(false)}
              onEnded={() => {
                finish(true)
                time(12)
              }}
              onError={() => unavailable(true)}
            />
            {!playing && !blocked && <span>{ended ? <RotateCcw /> : <Play />}</span>}
          </button>
          <div className="mf-deck">
            <button type="button" aria-label={label} onClick={toggle} disabled={blocked}>
              {playing ? <Pause /> : ended ? <RotateCcw /> : <Play />}
            </button>
            <div className="mf-marks" role="group" aria-label="Film chapters">
              {chapters.map(([at, name], i) => {
                const next = chapters[i + 1]?.[0] ?? 12
                const progress = Math.max(0, Math.min(1, (seconds - at) / (next - at)))
                return (
                  <button
                    key={at}
                    type="button"
                    aria-label={name}
                    title={name}
                    disabled={blocked}
                    onClick={() => {
                      const el = player.current!
                      el.currentTime = at
                      el.play().catch(() => {})
                    }}
                  >
                    <span>
                      <i style={{ transform: 'scaleX(' + progress + ')' }} />
                    </span>
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              aria-label={muted ? 'Turn sound on' : 'Mute film'}
              aria-pressed={!muted}
              onClick={() => {
                const el = player.current!
                el.muted = !muted
                mute(!muted)
                if (muted && el.paused) toggle()
              }}
              disabled={blocked}
            >
              {muted ? <VolumeX /> : <Volume2 />}
            </button>
            <a href={film} target="_blank" rel="noopener" aria-label="Open film in a new tab">
              <ArrowUpRight />
            </a>
          </div>
          <figcaption>
            <strong>The extra 50 metres</strong>
            <span>Knowledge Hub preview · 12s</span>
          </figcaption>
          <p className={blocked ? 'mf-transcript' : 'mf-alt'} id="film-transcript">
            A buyer needs 350 metres of cable. Minori checks the catalogue. Only full 100 m reels are sold.
            Four reels cost $432. Minori flags the extra 50 m and hands the rep a draft for review.
          </p>
        </figure>
      </div>
    </section>
  )
}
