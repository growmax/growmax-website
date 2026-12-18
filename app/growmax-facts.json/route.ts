import { evidence, reviewedOn, exampleLines, subtotalCents, sourceFile, resultFile } from '@/content/evidence'
import { plans, matrix, rates, topUps, teamCapacity, packTerms, quoteCost } from '@/content/pricing'
import { buyerGuides } from '@/content/buyer-guides'
import { BASE_URL } from '@/lib/seo/indexableRoutes'
export const dynamic = 'force-static'

export function GET() {
  return Response.json({
    product: 'Growmax',
    aiTeammate: 'Minori',
    reviewedOn,
    pricing: {
      source: BASE_URL + '/pricing',
      currency: 'USD',
      period: 'month',
      taxIncluded: false,
      plans: plans.map(({ name, price, credits, staff, accounts, warehouses, storageGB }) => ({
        name,
        price,
        minoriCredits: credits,
        staff,
        activeBuyingAccounts: accounts,
        warehouses,
        storageGB,
      })),
      featuresByPlan: matrix,
      minoriCreditsPerCompletedTask: Object.fromEntries(rates),
      oneTimeCreditPacks: topUps,
      packTerms,
      extraCapacityByArrangement: { ...teamCapacity, plans: plans.slice(1).map((p) => p.name) },
    },
    workedExamples: Object.entries(evidence).map(([path, e]) => ({
      subject: e.title,
      question: e.question,
      answer: e.answer,
      buyerTest: e.test,
      source: BASE_URL + path + '#worked-example',
      instructions: BASE_URL + buyerGuides[path].docs,
    })),
    sampleQuote: {
      fictional: true,
      status: 'Unsent draft',
      amounts: 'USD cents, before tax and delivery',
      input: BASE_URL + sourceFile,
      output: BASE_URL + resultFile,
      lines: exampleLines,
      subtotalCents,
      extractionAndDraftCredits: quoteCost,
    },
  })
}
