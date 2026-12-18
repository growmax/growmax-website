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
