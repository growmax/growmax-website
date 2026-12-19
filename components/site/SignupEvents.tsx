'use client'
import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { track } from '@vercel/analytics'

// The shared script handles Google events once across the site and docs.
export default function SignupEvents() {
  const [allowed, setAllowed] = useState(false)
  useEffect(() => {
    const sync = () => setAllowed(window.growmaxAnalyticsAllowed === true)
    const click = (event: Event) => {
      if (window.growmaxAnalyticsAllowed) track('signup_click', (event as CustomEvent).detail)
    }
    window.addEventListener('growmax:consent', sync)
    window.addEventListener('growmax:signup-click', click)
    sync()
    return () => {
      window.removeEventListener('growmax:consent', sync)
      window.removeEventListener('growmax:signup-click', click)
    }
  }, [])
  return allowed ? (
    <>
      <Analytics beforeSend={(event) => ({...event, url:event.url.split(/[?#]/)[0]})} />
      <SpeedInsights beforeSend={(event) => ({...event, url:event.url.split(/[?#]/)[0]})} />
    </>
  ) : null
}
