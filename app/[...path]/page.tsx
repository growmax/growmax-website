import { FeaturePage } from '@/components/site/Directory'
import { featurePages } from '@/content/featurePages'
import { Customers, Sap } from '@/components/site/Proof'
import { sapFaqs } from '@/content/proof'
import { notFound } from 'next/navigation'
import { pages, stories, info, hubQuestions } from '@/content/pages'
import { vendors } from '@/content/comparisons'
import { plans, pricingFAQ } from '@/content/pricing'
import { Feature, Comparison, Hub, Editorial } from '@/components/site/Pages'
import QuotingBenchmark from '@/components/site/QuotingBenchmark'
import Pricing from '@/components/site/Pricing'
import Start from '@/components/site/Start'
import { FAQ, End, Intro } from '@/components/site/Shared'
import { seo, Schema } from '@/lib/site/seo'
type Props = { params: Promise<{ path: string[] }> }
export const revalidate = false
export function generateStaticParams() {
  return pages
    .filter((p) => !['/', '/blog', '/privacy', '/terms-of-service'].includes(p.path))
    .map((p) => ({ path: p.path.slice(1).split('/') }))
}
export async function generateMetadata({ params }: Props) {
  const page = info('/' + (await params).path.join('/'))
  if (!page) return { title: 'Page not found | Growmax', robots: { index: false } }
  return seo(page)
}
export default async function Page({ params }: Props) {
  const path = '/' + (await params).path.join('/')
  const story = stories.find((p) => p.path === path)
  if (story) return <Feature p={story} />
  const vendor = vendors.find((p) => p.path === path)
  if (vendor) return <Comparison v={vendor} />
  const p = info(path)
  if (!p) notFound()
  if (featurePages.some((x) => x.path === path)) return <FeaturePage page={p} />
  if (path === '/ai-quoting/benchmark') return <QuotingBenchmark page={p} />
  if (path === '/customers')
    return (
      <>
        <Schema page={p} />
        <Customers />
      </>
    )
  if (path === '/sap-integration')
    return (
      <>
        <Schema page={p} faqs={sapFaqs} />
        <Sap />
      </>
    )
  if (path === '/pricing')
    return (
      <>
        <Schema
          page={p}
          faqs={pricingFAQ}
          extra={[
            {
              '@type': 'SoftwareApplication',
              name: 'Growmax',
              operatingSystem: 'Web, iOS, Android',
              applicationCategory: 'BusinessApplication',
              offers: plans.map((p) => ({
                '@type': 'Offer',
                name: p.name,
                priceCurrency: 'USD',
                price: p.price,
                url: 'https://www.growmax.io/pricing',
                description: p.credits + ' AI credits per month',
              })),
            },
          ]}
        />
        <Intro
          showSignup={false}
          kicker="Growmax pricing"
          title="Growmax plans"
          accent="and pricing."
          lead="Every plan includes Minori. Create your workspace first, then pay through Stripe to activate your plan."
        />
        <Pricing />
        <FAQ questions={pricingFAQ} />
        <End />
      </>
    )
  if (path === '/demo')
    return (
      <>
        <Schema page={p} faqs={hubQuestions[path]} />
        <Start />
        <FAQ questions={hubQuestions[path]} />
      </>
    )
  if (path === '/industries' || path === '/revenue-platform/compare') return <Hub path={path} />
  return <Editorial path={path} />
}
