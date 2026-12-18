'use client'
import { useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
const covers = [
  '/journal/595c3bfd-837d-4957-92b9-cbe3819e956b.jpg',
  '/journal/34140532-c2d7-4112-8ec3-cb15e847ffc2.jpg',
  '/journal/2bec760b-77d5-4408-93f5-803c803f8aec.jpg',
]
import type { Story } from '@/content/types'
type Item = {
  slug: string
  title: string
  category: string
  date: string
  excerpt: string
  readTime: string
  art: Story['art']
}
export default function Library({ items }: { items: Item[] }) {
  const [term, search] = useState(''),
    [category, pick] = useState('')
  const shown = items.filter(
    (a) =>
      (!category || a.category === category) &&
      (a.title + ' ' + a.category + ' ' + a.excerpt).toLowerCase().includes(term.trim().toLowerCase()),
  )
  return (
    <section className="shell library">
      <div className="filters">
        <label>
          <Search />
          <input
            placeholder="Search the library"
            aria-label="Search articles"
            type="search"
            value={term}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <select aria-label="Topic" value={category} onChange={(e) => pick(e.target.value)}>
          <option value="">All topics</option>
          {Array.from(new Set(items.map((a) => a.category)))
            .sort()
            .map((t) => (
              <option key={t}>{t}</option>
            ))}
        </select>
        <span aria-live="polite">{shown.length} articles</span>
      </div>
      <div className="index-grid">
        {shown.map((a, i) => (
          <a key={a.slug} href={'/blog/' + a.slug} className="article-card">
            {i < 3 && <img alt="" className="journal-photo" src={covers[i]} />}
            <div className="eyebrow">
              {a.category} · {a.date}
            </div>
            <h2>{a.title}</h2>
            <p>{a.excerpt}</p>
            <span className="link">
              Read article <ArrowUpRight />
            </span>
          </a>
        ))}
      </div>
      {!shown.length && (
        <div className="empty">
          <h2>No articles match that search.</h2>
          <button
            onClick={() => {
              search('')
              pick('')
            }}
            className="outline"
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  )
}
