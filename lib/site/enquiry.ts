import { localWorkspace } from './workflow'
import { previewOrigin, visit } from './visit'

export type Line = { sku: string; qty: number }
export type Match = Line & { label: string; reason: string }
export type Reading = {
  lines: Match[]
  choices: { sku: string; name: string }[]
  used: boolean
  remaining: number
}
export type Review = {
  key: string
  customer: string
  items: (Line & { name: string; price: string; amount: string })[]
  total: string
}
export type RecordLink = { id: string; quoteNumber: string; status: string; totalAmount: number }
async function request<T>(body: object, ms = 45000): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', 'X-Growmax-Preview': '1' }
  if (!localWorkspace) headers['X-Growmax-Visit'] = (await visit()).token
  const response = await fetch(previewOrigin + '/demo/enquiry', {
    method: 'POST',
    headers,
    credentials: 'omit',
    redirect: 'error',
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(ms),
  })
  const data = await response.json()
  if (!response.ok) throw Error(data.error || 'Growmax could not load this enquiry.')
  return data
}
export function checkFile(file: File) {
  if (!file.size || file.size > 512000) throw Error('Choose a non-empty file up to 500 KB.')
  if (!/\.(csv|txt|xlsx|pdf)$/i.test(file.name)) throw Error('Choose a CSV, Excel (.xlsx), PDF or text file.')
}
export async function readEnquiry(file: File) {
  checkFile(file)
  const encoded = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(Error('Choose the file again.'))
    reader.onload = () => resolve(String(reader.result).split(',')[1])
    reader.readAsDataURL(file)
  })
  return request<Reading>({ action: 'read', kind: file.name.toLowerCase().split('.').pop(), encoded }, 110000)
}
export function combine(lines: Line[]) {
  const merged = new Map<string, number>()
  for (const { sku, qty } of lines) {
    if (!sku || !Number.isSafeInteger(qty) || qty < 1 || qty > 9999)
      throw Error('Confirm each product and whole quantity before pricing.')
    const total = (merged.get(sku) || 0) + qty
    if (total > 9999) throw Error('Combined quantity exceeds 9,999 for ' + sku + '.')
    merged.set(sku, total)
  }
  return Array.from(merged, ([sku, qty]) => ({ sku, qty }))
}
export function quoteRequest<T>(lines: Line[], key?: string) {
  return request<T>({ action: key ? 'create' : 'review', lines, key })
}
