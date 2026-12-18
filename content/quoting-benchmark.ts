import inputs from '@/public/benchmarks/quoting-v1/inputs.json'
import key from '@/public/benchmarks/quoting-v1/answers.json'
import results from '@/public/benchmarks/quoting-v1/observations.json'

export const benchmarkPath = '/ai-quoting/benchmark'
export const kit = '/benchmarks/quoting-v1/'
export const archive = '/benchmarks/growmax-quoting-v1.zip'
export const testedOn = '2026-12-18'
export const { cases, rules, catalogue, version } = inputs
export const lines = key.map((line) => {
  const result = results.find((r) => r.id === line.id)
  if (!result) throw new Error('Missing benchmark observation ' + line.id)
  return { ...line, ...result, correct: line.sku === result.suggestion }
})
const clear = lines.filter((l) => l.sku)
const uncertain = lines.filter((l) => !l.sku)
export const scores = [clear, uncertain].map((group) => ({
  hit: group.filter((l) => l.correct).length,
  total: group.length,
}))
export const summary =
  'In a local Minori preview, Growmax matched 16 of 16 identifiable product lines. It withheld a suggestion on two of five unclear lines. The other three needed a question before quoting.'
export const scope =
  'Growmax created and scored these nine fictional enquiries. The test measures product selection. Prices, pack conversions, approvals and revisions are reference answers. Production AI performance can differ.'
export const benchmarkFAQ = [
  [
    'How do I test AI quoting software with my own system?',
    'Download the kit. Give your system the nine enquiries, catalogue and rules in inputs.json. Keep the answer key separate. Record its first decisions in predictions.csv and run the included scorer.',
  ],
  [
    'What went wrong on the three lines?',
    'The preview picked a box without dimensions and a breaker without its trip curve. On a third line it followed a 32 A product code even though the buyer wrote 16 A. A rep should clarify each request.',
  ],
  [
    'Does a correct product match mean a quote is ready?',
    'No. A request for 75 bolts can identify the right product and still need a decision about a box of 50. Ask before rounding up. Check the selling unit, price and approval limit before sending a quote.',
  ],
  [
    'Can I compare this score with a production system?',
    'Use the same inputs, record the model and settings, and report the two catalogue scores separately. The run used a small local model and a fixed catalogue. It cannot predict accuracy on a new catalogue or establish a vendor ranking.',
  ],
]
