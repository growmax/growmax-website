'use client'
import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'
import { signupUrl } from '@/lib/site/signup'

// One event per outbound signup click. Do not claim a completed account or payment.
// Only controlled labels and plan IDs are emitted, never URL parameters or form values.
export default function SignupEvents() {
  useEffect(() => {
    const portal = new URL(signupUrl())
    function record(event: MouseEvent) {
      if (event.defaultPrevented || !(event.target instanceof Element)) return
      const link = event.target.closest('a')
      if (!link || link.origin !== portal.origin || link.pathname !== portal.pathname) return
      const plan = new URL(link.href).searchParams.get('plan')
      if (link.href !== signupUrl(plan)) return
      const type =
        location.pathname === '/'
          ? 'home'
          : location.pathname.startsWith('/blog/')
            ? 'article'
            : location.pathname.startsWith('/comparisons/')
              ? 'comparison'
              : location.pathname === '/pricing'
                ? 'pricing'
                : 'page'
      const placement = link.dataset.signup || (link.closest('.prose') ? 'article_text' : 'other')
      trackEvent('signup_click', { page_type: type, placement, plan: plan ?? 'default' })
    }
    document.addEventListener('click', record)
    return () => document.removeEventListener('click', record)
  }, [])
  return null
}
