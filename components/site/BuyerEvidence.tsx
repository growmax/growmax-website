import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import { evidence, factsPath, resultFile, sourceFile, sampleTasks } from '@/content/evidence'

export default function BuyerEvidence({ path }: { path: string }) {
  const item = evidence[path]
  if (!item) return null
  const quote = path === '/ai-quoting'
  return (
    <section className="shell buyer-evidence" id="worked-example" aria-labelledby="example-heading">
      <div>
        <span className="kicker">Try it with sample data</span>
        <h2 id="example-heading">{item.question}</h2>
        <p>{item.answer}</p>
        {quote && (
          <a href="/ai-quoting/benchmark">Test nine sample RFQs <ArrowUpRight size={16} /></a>
        )}
        <a href={item.next}>
          {item.link} <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="example-sheet">
        <span className="kicker">{quote ? 'Ridgeline · Draft quote' : 'Check the numbers'}</span>
        <dl>
          {item.rows.map(([label, n]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{n}</dd>
            </div>
          ))}
        </dl>
        <p>{item.test}</p>
        {quote && (
          <p>
            Using all of Solo’s monthly credits for this workflow covers {sampleTasks} file-to-quote drafts.
          </p>
        )}
        <div>
          {quote && (
            <>
              <a href={sourceFile} download>
                <ArrowDownToLine size={15} /> Enquiry CSV
              </a>
              <a href={resultFile} download>
                <ArrowDownToLine size={15} /> Draft CSV
              </a>
            </>
          )}
          <a href={factsPath}>
            Source data <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
