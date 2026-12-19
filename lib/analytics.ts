import { track } from '@vercel/analytics'

type AnalyticsData = Record<string, string | number | boolean>

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | IArguments>
    umami?: {
      track(name: string, data?: AnalyticsData): void
    }
  }
}

// Use the existing Google tag in GTM-WGDCWGV. Its GA4 click trigger targets
// a legacy CSS class. A dataLayer object alone never reaches this stream.
// The Google command queue expects an arguments object, even before tag load.
function googleEvent(..._args: ['event', 'generate_lead' | 'signup_click', AnalyticsData]) {
  window.dataLayer?.push(arguments)
}

export function trackEvent(name: string, data?: AnalyticsData): void {
  if (typeof window === 'undefined') return

  try {
    window.umami?.track(name, data)
  } catch {
    // A blocked tracker must never interfere with the form or the other trackers.
  }

  try {
    window.dataLayer = window.dataLayer || []
    if (name === 'generate_lead' || name === 'signup_click') {
      googleEvent('event', name, { ...data, send_to: 'G-6BRERV4M0J' })
    } else {
      window.dataLayer.push({ event: name, ...data })
    }
  } catch {
    // The tag may be unavailable.
  }

  try {
    // Vercel Web Analytics custom events (shown under Events, filterable by referrer such as
    // chatgpt.com or perplexity.ai, so AI-referred conversions can be compared with search).
    track(name, data)
  } catch {
    // Same rule: never break the page for analytics.
  }
}
