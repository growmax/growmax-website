import { saveLead } from '@/lib/site/leads'
import { preview } from '@/lib/site/preview'
import { NextResponse } from 'next/server'

import { insertNewsletterSchema } from '@/lib/schema'

export async function POST(req: Request) {
  if (preview)
    return NextResponse.json({ error: 'Local preview only' }, { status: 403 })
  try {
    const body = await req.json().catch(() => null)
    const parsed = insertNewsletterSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    const { check } = await saveLead(req, 'newsletter', parsed.data)
    if (check) return NextResponse.json({ checked: true }, { status: 200 })
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 503 })
  }
}
