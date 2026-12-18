'use client'

import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { ArrowUpRight, LayoutGrid } from 'lucide-react'
import { MinoriFilm } from './MinoriFilm'
import { FollowSun } from './FollowSun'
import { Motion } from './Workspace'

const moods = ['original', 'grove', 'solstice', 'midnight'] as const
const earlier = ['alpine', 'assembly', 'harbour'] as const
const names = {
  original: 'Original',
  grove: 'Spring',
  solstice: 'Golden hour',
  midnight: 'Midnight',
  alpine: 'Alpine',
  assembly: 'Assembly',
  harbour: 'Harbour',
  compare: 'Compare',
  minori: 'Meet Minori',
}
type Mood = (typeof moods)[number]
type Scene = keyof typeof names

function Panorama({ mood }: { mood: Mood }) {
  return (
    <picture>
      <source
        media="(max-width:740px)"
        srcSet={'/always/' + (mood === 'original' ? 'portrait' : mood + '-mobile') + '.webp'}
      />
      <img
        className="world"
        src={'/always/' + (mood === 'original' ? 'world' : mood) + '.webp'}
        alt=""
        fetchPriority="high"
      />
    </picture>
  )
}

// No review controls on the public homepage. Query links can be bookmarked and shared.
export function HeroScene({ copy, children }: { copy: ReactNode; children: ReactNode }) {
  const [scene, setScene] = useState<Scene | undefined>(undefined)
  useEffect(() => {
    function sync() {
      const key = new URLSearchParams(location.search).get('scene')
      const match = [...moods, ...earlier, 'minori' as const, 'compare' as const].find((s) => key === s)
      setScene(match)
    }
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  function choose(e: MouseEvent<HTMLAnchorElement>, next: Scene) {
    if (e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    e.preventDefault()
    if (next !== scene) {
      window.history.pushState(null, '', e.currentTarget.href)
      setScene(next)
    }
    if (next === 'compare' || scene === 'compare') window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function link(s: Scene) {
    return {
      href: '/?scene=' + s,
      rel: 'nofollow',
      onClick: (e: MouseEvent<HTMLAnchorElement>) => choose(e, s),
    }
  }
  if (scene === 'minori') return <MinoriFilm />
  if (!scene) return <FollowSun />
  const mood = moods.find((s) => s === scene)
  const concepts = earlier.find((s) => s === scene)
  if (scene === 'compare') {
    return (
      <section className="gm-comparison" aria-label="Compare homepage artwork">
        <h1>Growmax homepage</h1>
        <div className="gm-moods">
          {moods.map((s) => (
            <a key={s} {...link(s)} aria-label={'Open ' + names[s] + ' homepage'}>
              <div className="gm-mini" data-mood={s} aria-hidden="true">
                <Panorama mood={s} />
                <span>
                  Your B2B sales team,
                  <br />
                  <em>always on.</em>
                </span>
                <img className="gm-mini-minori" src="/minori/on-duty.webp" alt="" />
              </div>
              <div className="gm-mood-caption">
                {names[s]} <ArrowUpRight aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
        <nav className="gm-other-art" aria-label="Earlier concepts">
          <a href="/">
            Play all four seasons <ArrowUpRight aria-hidden="true" />
          </a>
          <a {...link('minori')}>
            Meet Minori <ArrowUpRight aria-hidden="true" />
          </a>
          <span>Other scenes</span>
          {earlier.map((s) => (
            <a key={s} {...link(s)}>
              {names[s]} <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </nav>
      </section>
    )
  }
  return (
    <>
      <section className="hero" data-mood={mood} aria-label="Growmax AI sales and commerce">
        {copy}
        {concepts ? (
          <div className="gm-landscape" data-art={concepts}>
            <img
              src={'/always/' + concepts + '.webp'}
              width="1984"
              height="793"
              alt=""
              fetchPriority="high"
            />
          </div>
        ) : (
          <>
            <div className="scene">
              <Panorama mood={mood ?? 'original'} />
              {children}
            </div>
            <Motion />
          </>
        )}
      </section>
      {scene && (
        <nav className="gm-art-review" aria-label="Homepage artwork">
          <div>
            {(concepts ? earlier : moods).map((s) => (
              <a key={s} {...link(s)} aria-current={s === scene ? 'page' : undefined}>
                <i data-swatch={s} aria-hidden="true" />
                {names[s]}
              </a>
            ))}
          </div>
          <a {...link('compare')} aria-label="Compare homepage artwork">
            <LayoutGrid aria-hidden="true" />
            <span>Compare</span>
          </a>
        </nav>
      )}
    </>
  )
}
