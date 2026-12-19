import { ArrowUpRight } from 'lucide-react'
import { signupUrl } from '@/lib/site/signup'
import { plans } from '@/content/pricing'

export function Signup({
  place,
  plan,
  label = 'Sign up',
  className = 'solid',
}: {
  place: string
  plan?: string
  label?: string
  className?: string
}) {
  return (
    <a data-signup={place} href={signupUrl(plan)} className={className}>
      {label} <ArrowUpRight aria-hidden="true" />
    </a>
  )
}

export function TopicSignup({ place, plan }: { place: string; plan: string }) {
  return <Signup place={place} plan={plan} label={'Sign up for ' + (plan === 'Solo' ? 'Growmax' : plan)} />
}

export const soloLabel = 'Start for $' + plans[0].price + '/mo'
