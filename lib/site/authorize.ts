import 'server-only'
import { timingSafeEqual } from 'node:crypto'

export function authorized(req: Request, secret?: string) {
  if (!secret || secret.length < 40) return false
  const expected = Buffer.from('Bearer ' + secret)
  const given = Buffer.from(req.headers.get('authorization') || '')
  return expected.length === given.length && timingSafeEqual(given, expected)
}
