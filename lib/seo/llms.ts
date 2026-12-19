import sanitize from 'sanitize-html'
import { evidence, factsPath, sourceFile, resultFile } from '@/content/evidence'
import { benchmarkPath, benchmarkFAQ, summary, scope, kit, archive } from '@/content/quoting-benchmark'
import { ai } from '@/content/ai'
import { testsByVendor, vendors } from '@/content/comparisons'
import { features } from '@/content/features'
import { approvalFAQ, featurePages, priceFAQ } from '@/content/featurePages'
import { industries } from '@/content/industries'
import { homeQuestions, hubQuestions, hubs, stories } from '@/content/pages'
import { matrix, packTerms, plans, pricingFAQ, quoteTerms, rates } from '@/content/pricing'
import { customerFacts, proofPages, sapFaqs } from '@/content/proof'
import { trade } from '@/content/trade'
import { bodySections, review } from '@/lib/site/review'
import { buyerGuides } from '@/content/buyer-guides'
import { articles } from '@/lib/site/articles'
import { signupUrl } from '@/lib/site/signup'
import { getDocsIndex } from './docs'
import { BASE_URL } from './indexableRoutes'

// Keep every published URL in the compact index. Only the long edition expands
// product workflows, answers, evidence, comparison tasks and article bodies.
const sections = [
  ['Growmax', hubs],
  [
    'B2B sales and commerce',
    [...featurePages, ...stories.filter((s) => !ai.includes(s) && !industries.includes(s))],
  ],
  ['Minori and AI teammates', ai],
  ['Customers and integrations', proofPages],
  ['Industry examples', industries],
  ['Platform comparisons', vendors],
] as const

const questions: Record<string, readonly (readonly string[])[]> = {
  [benchmarkPath]: benchmarkFAQ,
  '/': homeQuestions,
  '/pricing': pricingFAQ,
  '/b2b-pricing': priceFAQ,
  '/order-approvals': approvalFAQ,
  '/sap-integration': sapFaqs,
}

const singleLine = (text: string) => text.replace(/\s+/g, ' ').trim()

// Keep headings, paragraphs, list items and table rows separate in article text.
// Removing all the HTML first used to join the last word of a paragraph to the next one.
function plain(html: string) {
  const blocks = html
    .replace(/<(?:br\b[^>]*|\/(?:p|li|div|blockquote|h[1-6]|tr|pre|dt|dd))>/gi, '\n')
    .replace(/<\/t[hd]>\s*(?=<t[hd]\b)/gi, ' | ')
    .replace(/<li\b[^>]*>/gi, '- ')
  return sanitize(blocks, { allowedTags: [], allowedAttributes: {} })
    .replace(/&amp;/g, '&')
    .split('\n')
    .map(singleLine)
    .filter(Boolean)
    .join('\n')
}

function link(path: string, name: string, description?: string) {
  const label = singleLine(name).replace(/[[\]]/g, '\\$&')
  const url = path.startsWith('/') ? BASE_URL + path : path
  return '- [' + label + '](' + url + ')' + (description ? ': ' + singleLine(description) : '')
}

const amount = (n: number) => n.toLocaleString('en-US')

const taskRates = rates.map(
  ([name, fee]) => name + ' · ' + fee + (fee === 1 ? ' credit' : ' credits') + ' each',
)

function plansList(full: boolean) {
  const entries = plans.map((p) =>
    link(
      signupUrl(p.name),
      p.name,
      'US$' +
        amount(p.price) +
        ' per month with ' +
        amount(p.credits) +
        ' AI credits. ' +
        p.fit +
        (full ? ' ' + p.features.join(' · ') : ''),
    ),
  )
  if (full) {
    const table = [matrix[0], matrix[0].map(() => '---'), ...matrix.slice(1)]
    entries.push('', table.map((row) => '| ' + row.join(' | ') + ' |').join('\n'))
    entries.push(
      '',
      '#### AI credits per completed task',
      '',
      taskRates.map((rate) => '- ' + rate).join('\n'),
    )
  }
  return entries.join('\n')
}

function details(path: string) {
  const text: string[] = []
  const buyerGuide = buyerGuides[path]
  if (buyerGuide)
    text.push('**' + buyerGuide.question + '** ' + buyerGuide.answer, link(buyerGuide.docs, buyerGuide.label))
  if (path === '/pricing') text.push(plansList(true))
  if (path === '/customers') text.push(...customerFacts.map((row) => row.join(' — ')))
  const story = stories.find((s) => s.path === path)
  if (story)
    text.push(story.lead, story.example, ...story.steps.map(([label, body]) => '**' + label + '** ' + body))
  const order = trade[path]
  if (order)
    text.push(
      'Sample enquiry from ' + order.buyer + ' — ' + order.request,
      order.items.map((row) => '- ' + row.join(' · ')).join('\n'),
      order.check,
      order.decision,
    )
  const vendor = vendors.find((v) => v.path === path)
  if (vendor) {
    const t = testsByVendor[path]
    text.push(
      t.strength,
      t.growmax,
      vendor.need,
      vendor.test,
      vendor.question,
      ...t.steps,
      ...t.questions.map(([q, a]) => '**' + q + '** ' + a),
      link(vendor.source, vendor.label + ' reference'),
    )
  }
  for (const [question, answer] of story?.faqs ?? questions[path] ?? hubQuestions[path] ?? [])
    text.push('**' + question + '** ' + answer)
  if (path === '/features') {
    text.push('Availability depends on the subscription, configuration and user permissions.')
    for (const group of new Set(features.map((f) => f[0]))) {
      text.push(
        '#### ' + group,
        features
          .filter((f) => f[0] === group)
          .map(([, title, body, target]) => link(target, title, body))
          .join('\n'),
      )
    }
  }
  return text
}

export async function guide(full: boolean) {
  const [docs, posts] = await Promise.all([getDocsIndex(full), articles(full)])
  const out = [
    '# Growmax',
    '> AI sales and commerce for B2B distributors, manufacturers and wholesalers. Minori is the AI teammate inside Growmax.',
    '[Sign up for Growmax](' + signupUrl() + '). Choose a paid plan and a data region. [Compare plans](' + BASE_URL + '/pricing).',
    '[Try the Growmax app](' + BASE_URL + '/#workspace) with fictional records. Features depend on the plan, permissions and connected data.',
    'Minori can read an enquiry, suggest catalogue matches and prepare a quotation for review. Growmax calculates the prices. A team can follow the sale through ordering, fulfilment, invoicing and collection.',
  ]
  out.push(
    '## Industrial RFQ benchmark, version 1.0',
    link(kit + 'inputs.json', 'Benchmark catalogue, cases and pricing rules', summary + ' ' + scope),
    link(kit + 'observations.json', 'Measured Minori preview suggestions'),
    link(kit + 'answers.json', 'Expected decisions and commercial explanations'),
    link(archive, 'Excel and CSV enquiries with offline scorer, ZIP'),
    '## Worked examples for buyers',
    link(factsPath, 'Growmax pricing, plan limits and worked examples as JSON'),
    link(sourceFile, 'Fictional Ridgeline enquiry without product codes, CSV'),
    link(resultFile, 'Ridgeline draft with matched products and account prices, CSV'),
    ...Object.entries(evidence).map(([path, item]) =>
      link(path + '#worked-example', item.question, item.answer),
    ),
  )
  for (const [section, pages] of sections) {
    out.push('## ' + section)
    if (full) {
      for (const p of pages)
        out.push('### ' + p.title, link(p.path, p.label, p.description), ...details(p.path))
    } else {
      out.push(
        pages
          .map((p) => {
            const notes =
              p.path === '/pricing'
                ? [p.description, quoteTerms, packTerms, taskRates.join('. ') + '.'].join(' ')
                : p.description
            return link(p.path, p.title, notes)
          })
          .join('\n'),
      )
      if (pages === hubs) out.push('## Monthly plans with Minori', plansList(false))
    }
  }
  out.push('## Documentation', link('/docs/', 'Help and developer documentation'))
  if (docs)
    for (const group of [
      ...docs.guides,
      { label: 'Developers', pages: docs.developers },
      { label: 'API references', pages: docs.apiRoots },
      ...(full ? [{ label: 'REST API reference', pages: docs.restEndpoints }] : []),
    ]) {
      if (group.pages.length)
        out.push(
          '## ' + group.label,
          group.pages.map((d) => link(d.path, d.title, full ? d.description : undefined)).join('\n'),
        )
    }
  out.push('## Growmax Intelligence')
  if (full) {
    for (const a of posts) {
      out.push(
        '### ' + singleLine(a.title),
        link('/blog/' + a.slug, a.title, review(a) ? undefined : a.excerpt),
      )
      const revision = review(a)
      if (revision) out.push('#### ' + singleLine(revision.question), revision.answer)
      for (const part of bodySections(a)) {
        if (part.heading) out.push('#### ' + singleLine(part.heading))
        const paragraphs = plain(part.content)
        if (paragraphs) out.push(paragraphs)
      }
      if (revision)
        out.push(
          '#### ' + singleLine(revision.label),
          link(revision.path, 'Explore Growmax'),
          link(revision.docs, 'Read the setup guide'),
        )
    }
  } else out.push(posts.map((a) => link('/blog/' + a.slug, a.title)).join('\n'))
  if (full && docs.graphPages.length)
    out.push('## GraphQL operations and types', docs.graphPages.map((p) => link(p.path, p.title)).join('\n'))
  out.push(
    '## Site indexes',
    [
      full
        ? link('/llms.txt', 'Growmax link index')
        : link('/llms-full.txt', 'Full Growmax product guide and articles'),
      link('/sitemap.xml', 'Marketing pages and published articles'),
      link('/docs/sitemap.xml', 'Product documentation and API references'),
      link('/feed.xml', 'Latest articles in RSS'),
    ].join('\n'),
  )
  // Preserve case-sensitive URLs and identifiers when normalizing older display names.
  return (
    out
      .join('\n\n')
      .replace(/https?:\/\/[^\s)]+|Growmax ARC|Growmax Enterprise|\bARC\b/g, (value) =>
        value.startsWith('http') ? value : 'Growmax',
      ) + '\n'
  )
}
