import { saveLead } from '@/lib/site/leads'
import { preview } from '@/lib/site/preview'
import { NextResponse, after } from 'next/server'

import { insertDemoRequestSchema } from '@/lib/schema'

export async function POST(req: Request) {
  if (preview)
    return NextResponse.json({ error: 'Local preview only' }, { status: 403 })
  try {
    const body = await req.json().catch(() => null)
    const parsed = insertDemoRequestSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

    const { check } = await saveLead(req, 'demo-requests', parsed.data)
    if (check) return NextResponse.json({ checked: true }, { status: 200 })

    const webhookUrl = process.env.GOOGLE_CHAT_WEBHOOK_URL
    const data = parsed.data
    if (webhookUrl) {
      after(async () => {
        try {
          const res = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              text: `*New Demo Request*\n\n*Name:* ${data.firstName} ${data.lastName}\n*Email:* ${data.email}\n*Company:* ${data.company}\n*Company Size:* ${data.companySize}\n*Modules:* ${data.modules.join(', ')}\n*Message:* ${data.message || 'N/A'}`,
            }),
          })
          if (res.ok) {
            console.log('[webhook] delivered', res.status)
          } else {
            console.error('[webhook] Failed:', res.status)
          }
        } catch {
          console.error('[webhook] Delivery failed')
        }
      })
    } else {
      console.warn('[webhook] GOOGLE_CHAT_WEBHOOK_URL not set; skipping notification')
    }

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to submit demo request' }, { status: 503 })
  }
}
