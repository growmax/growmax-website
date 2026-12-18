import { info } from '@/content/pages'
import type { Article } from './articles'
import sanitize from 'sanitize-html'

// Keep the answer and suggested reading in ordinary, editable Payload sections.
// If an editor changes their shape, render the original sections in the article.
export const answerId = 'growmax-answer'
export const nextId = 'growmax-next-steps'
type Source = Pick<Article, 'sections'>

export function review({ sections }: Source) {
  const first = sections[0]
  const last = sections.at(-1)
  if (first?.headingId !== answerId || !first.heading || last?.headingId !== nextId || !last.heading) return
  if (!/^\s*<p>[^<>]+<\/p>\s*$/i.test(first.content)) return
  const links = [...last.content.matchAll(/<a href="(\/[a-z0-9-/]+)"[^>]*>([^<>]+)<\/a>/g)]
  const path = links[0]?.[1]
  const docs = links[1]?.[1]
  if (links.length !== 2 || !path || !info(path) || !docs?.startsWith('/docs/')) return
  const text = (s: string) =>
    sanitize(s, { allowedTags: [], allowedAttributes: {} })
      .replaceAll('&amp;', '&')
      .replaceAll('&lt;', '<')
      .replaceAll('&gt;', '>')
      .trim()
  if (
    links[0][2] !== 'Explore Growmax' ||
    links[1][2] !== 'Read the setup guide' ||
    text(last.content) !== text(links[0][2] + links[1][2])
  )
    return
  const answer = text(first.content)
  if (!answer) return
  return { question: first.heading, answer, path, label: last.heading, docs }
}

export function bodySections(a: Source) {
  return (review(a) ? a.sections.slice(1, -1) : a.sections).filter((s) => s.heading || s.content)
}
