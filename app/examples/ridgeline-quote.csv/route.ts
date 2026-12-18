import { exampleLines, subtotalCents } from '@/content/evidence'
export const dynamic = 'force-static'
const money = (cents: number) => (cents / 100).toFixed(2)
export function GET() {
  const lines = [
    'SKU,Matched product,Quantity,Unit price USD,Line subtotal USD',
    ...exampleLines.map((line) =>
      [line.sku, line.item, line.quantity, money(line.unitCents), money(line.lineCents)].join(','),
    ),
    ',Sample subtotal before tax and delivery,,,' + money(subtotalCents),
  ]
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="ridgeline-quote.csv"',
    },
  })
}
