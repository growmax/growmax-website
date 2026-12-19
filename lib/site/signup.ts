import { plans } from '@/content/pricing'

/** Only a public plan identifier crosses domains. No email or arbitrary return URL. */
export function signupUrl(plan?: string | null) {
  const url = new URL(process.env.NEXT_PUBLIC_GROWMAX_UAT === '1'
    ? 'https://signup.growmax.dev/'
    : 'https://signup.growmaxai.com/')
  const key = plan?.trim().toLowerCase()
  if (key && plans.some((p) => p.name.toLowerCase() === key)) url.searchParams.set('plan', key)
  return url.href
}

// The Google tag can decorate the anchor before our delegated click handler.
// Validate a copy so the browser still carries the linker to onboarding.
export function signupClickPlan(href: string): string | null {
  const url = new URL(href)
  if (url.searchParams.getAll('_gl').length > 1) return null
  url.searchParams.delete('_gl')
  const plan = url.searchParams.get('plan')
  if (url.href !== signupUrl(plan)) return null
  return plan ?? 'default'
}
