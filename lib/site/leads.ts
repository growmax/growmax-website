import 'server-only'
import { authorized } from './authorize'
import type { InsertDemoRequest, InsertNewsletter } from '@/lib/schema'

export async function saveLead(
  request: Request,
  kind: 'demo-requests' | 'newsletter',
  data: InsertDemoRequest | InsertNewsletter,
) {
  const base = process.env.GROWMAX_LEADS_URL
  const secret = process.env.GROWMAX_LEADS_SECRET
  if (!base || !secret) throw Error('Lead service is unconfigured')
  const check = data.email.toLowerCase().endsWith('@example.invalid')
  if (check && !authorized(request, secret)) throw Error('Unauthenticated delivery test')
  const response = await fetch(new URL('/' + kind, base), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      authorization: 'Bearer ' + secret,
      ...(check ? { 'x-growmax-probe': 'rollback' } : {}),
    },
    body: JSON.stringify(data),
    redirect: 'error',
    cache: 'no-store',
    signal: AbortSignal.timeout(11000),
  })
  if (response.status !== (check ? 200 : 201)) throw Error('Lead storage unavailable')
  return { check }
}
