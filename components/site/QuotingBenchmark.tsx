import { Signup } from './Signup'
import { ArrowDownToLine, ArrowUpRight, Check, CircleAlert, Minus } from 'lucide-react'
import {
  archive,
  benchmarkFAQ,
  benchmarkPath,
  cases,
  catalogue,
  kit,
  lines,
  rules,
  scope,
  scores,
  summary,
  testedOn,
  version,
} from '@/content/quoting-benchmark'
import { BASE_URL } from '@/lib/seo/indexableRoutes'
import { Schema, type PageInfo } from '@/lib/site/seo'
import { End, FAQ } from './Shared'
import EnquiryReader from './EnquiryReader'
import s from './QuotingBenchmark.module.css'

const assets = [
  ['Test kit', archive, 'application/zip'],
  ['Inputs', kit + 'inputs.json', 'application/json'],
  ['Reference decisions', kit + 'answers.json', 'application/json'],
  ['Preview results', kit + 'observations.json', 'application/json'],
  ['Catalogue', kit + 'catalogue.csv', 'text/csv'],
]
export default function QuotingBenchmark({ page }: { page: PageInfo }) {
  const dataset = {
    '@type': 'Dataset',
    '@id': BASE_URL + benchmarkPath + '#dataset',
    name: page.title,
    description: summary + ' ' + scope,
    creator: { '@type': 'Organization', name: 'Growmax', url: BASE_URL + '/' },
    version,
    datePublished: testedOn,
    url: BASE_URL + benchmarkPath,
    isAccessibleForFree: true,
    variableMeasured: ['Product matches', 'Suggestions withheld on unclear lines'],
    distribution: assets.map(([name, path, encodingFormat]) => ({
      '@type': 'DataDownload',
      name,
      encodingFormat,
      contentUrl: BASE_URL + path,
    })),
  }
  return (
    <>
      <Schema page={page} parent="/ai-quoting" faqs={benchmarkFAQ} extra={[dataset]} />
      <div className={s.page}>
        <section className={'shell ' + s.hero}>
          <div>
            <div className={s.tag}>
              <span /> AI quoting benchmark &nbsp; / &nbsp; Vol. 01
            </div>
            <h1>
              When should AI <em>ask first?</em>
            </h1>
            <p>{summary}</p>
            <div className={s.actions}>
              <Signup place="benchmark" className="benchmark-start" label="Sign up for Growmax" />
              <a href={archive} download>
                Download test kit <ArrowDownToLine size={17} />
              </a>
              <a href="#cases">
                Inspect all 21 lines <span aria-hidden>↓</span>
              </a>
            </div>
          </div>
          <div className={s.card}>
            <div className={s.topline}>
              <span>Minori · Local preview</span>
              <time dateTime={testedOn}>18 Dec 2026</time>
            </div>
            <div className={s.score}>
              {['Clear products matched', 'Unclear requests withheld'].map((label, i) => (
                <div key={label}>
                  <strong>
                    {scores[i].hit}
                    <small> / {scores[i].total}</small>
                  </strong>
                  <p>{label}</p>
                </div>
              ))}
            </div>
            <div aria-label="Catalogue decision by enquiry line" className={s.strip}>
              {lines.map((l) => (
                <a
                  key={l.id}
                  className={!l.correct ? s.miss : l.sku ? s.hit : s.hold}
                  href={'#line-' + l.id}
                  aria-label={
                    'Line ' +
                    l.id +
                    ' · ' +
                    (!l.correct ? 'Incorrect suggestion' : l.sku ? 'Product matched' : 'Correctly withheld')
                  }
                  title={l.description}
                >
                  {!l.correct ? <CircleAlert /> : l.sku ? <Check /> : <Minus />}
                  <span>{l.id}</span>
                </a>
              ))}
            </div>
            <div className={s.legend}>
              <span>
                <i />
                Matched
              </span>
              <span>
                <i />
                Withheld
              </span>
              <span>
                <i />
                Incorrect
              </span>
            </div>
            <p>Each tile opens the source line and the expected decision.</p>
          </div>
        </section>
        <div className={s.band}>
          <div className={'shell ' + s.facts}>
            {[
              '9 enquiry files',
              '2 buyer accounts',
              catalogue.length + ' products',
              '1 revision',
              'USD before tax',
            ].map((v) => (
              <span key={v}>{v}</span>
            ))}
          </div>
        </div>
        <EnquiryReader />
        <section className={'shell ' + s.method} id="method">
          <div>
            <div className={s.tag}>Test method &nbsp; / &nbsp; v{version}</div>
            <h2>
              Run the same <em>test.</em>
            </h2>
            <p>
              Try any quoting tool with the same files. Keep the answers hidden until you have saved its first
              decisions.
            </p>
            <div className={s.files}>
              {assets.map(([name, path]) => (
                <a key={path} href={path} download>
                  {name} <ArrowDownToLine size={16} />
                </a>
              ))}
            </div>
          </div>
          <div className={s.notes}>
            <h3>What did we measure?</h3>
            <p>{scope}</p>
            <p>
              We fixed the catalogue and answer key before running two Excel workbooks and seven CSV files
              once each. Five files with 14 lines went through local Qwen 3.5 4B at temperature zero and the
              preview’s matching checks. Four files with seven lines resolved by product code alone.
            </p>
            <h3>How did we score it?</h3>
            <p>
              Each source line counts once. A clear request earns a match only for the exact catalogue code.
              An unclear request earns credit only when the suggestion is blank. The test includes prior
              revisions to measure product identification on the original input.
            </p>
            <p>
              Use <code>python3 score.py</code> to verify the recorded scores offline. Use{' '}
              <code>python3 score.py predictions.csv</code> to check a separate system’s output, including its
              commercial decisions. No files are uploaded.
            </p>
            <details>
              <summary>Account prices and quoting rules</summary>
              <ol>
                {rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ol>
            </details>
            <details>
              <summary>Catalogue and selling units</summary>
              {catalogue.map((c) => (
                <p key={c.sku}>
                  <b>{c.sku}</b> · {c.name} · {c.part} · ${(c.listCents / 100).toFixed(2)} per {c.unit}
                </p>
              ))}
            </details>
            <a href="/ai-quoting#worked-example">
              Follow a priced quote from enquiry to review <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      </div>
      <FAQ questions={benchmarkFAQ} />
      <End title="Bring your own" accent="enquiry." />
    </>
  )
}
