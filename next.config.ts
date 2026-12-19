import type { NextConfig } from 'next'
import { indexingRedirects } from './blog-aliases'

if (process.env.VERCEL && process.env.NEXT_PUBLIC_GROWMAX_PREVIEW === '1') {
  throw new Error('The private Growmax workspace can run only on localhost.')
}
const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_GROWMAX_PREVIEW: process.env.NEXT_PUBLIC_GROWMAX_PREVIEW === '1' ? '1' : '0',
    NEXT_PUBLIC_SITE_PREVIEW: process.env.VERCEL_ENV === 'preview' || process.env.GROWMAX_PREVIEW === '1' ? '1' : '0',
  },
  // The docs proxied at /docs (middleware.ts) use trailing-slash URLs while this site does not.
  // Next's automatic redirect would strip the docs' slash and loop with the docs origin, so it is
  // off here and middleware.ts performs the same no-trailing-slash redirect for every other path.
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  devIndicators: false,
  experimental: { cpus: 4 },
  async redirects() {
    return [
      // GSC indexing fixes 2026-09-21: 50 permanent redirects for Soft 404 / dead URLs
      ...indexingRedirects.filter(
        (r) =>
          ![
            '/order-management',
            '/sales-rep-app',
            '/arc/pricing',
            '/arc/compare/pepperi',
            '/arc/ai/connect',
            '/quote-management',
          ].includes(r.source),
      ),
      { source: '/enterprise', destination: '/revenue-platform', permanent: true },
      { source: '/arc/pricing', destination: '/pricing', permanent: true },

      { source: '/arc/compare/b2b-wave', destination: '/comparisons/b2b-wave-alternatives', permanent: true },
      { source: '/arc/compare/pepperi', destination: '/comparisons/pepperi-alternatives', permanent: true },
      { source: '/minori-ai/original', destination: '/minori-ai', permanent: true },
      { source: '/minori-ai-2', destination: '/minori-ai', permanent: true },
      {
        source: '/blog/best-spare-parts-management-software-in-growth-verticals',
        destination: '/solutions/spare-parts-ecommerce',
        permanent: true,
      },
      // Legacy AI pages → Minori AI
      { source: '/arc/ai', destination: '/minori-ai', permanent: true },
      {
        source: '/arc/ai/claude-commerce-agents',
        destination: '/minori-ai/commerce-agents',
        permanent: true,
      },
      { source: '/arc/ai/connect', destination: '/minori-ai/connect', permanent: true },
      { source: '/arc/ai/minori', destination: '/minori-ai/how-it-works', permanent: true },
      // Help and developer entry points → the product docs at /docs (proxied from the ARC docs site)
      { source: '/help', destination: '/docs/', permanent: true },
      { source: '/help-center', destination: '/docs/', permanent: true },
      { source: '/support/docs', destination: '/docs/', permanent: true },
      { source: '/developers', destination: '/docs/developers/', permanent: true },
      { source: '/api-docs', destination: '/docs/api/graphql/', permanent: true },
      { source: '/api-reference', destination: '/docs/api/graphql/', permanent: true },
      // The generated reference no longer publishes these retired Bid Desk operations and types.
      // Send old bookmarks to the maintained Bid Desk integration guide, never a different API type.
      ...[
        'graphql/types/enums/bid-desk-answer-status',
        'graphql/types/enums/bid-catch-up-status',
        'graphql/types/objects/bid-desk-answer',
        'graphql/operations/queries/bid-desk-recent-answers',
        'rest/growmax-arc-service-api',
      ].flatMap((path) => {
        const source = '/docs/api/' + path
        const destination = path.startsWith('rest/') ? '/docs/api/rest/' : '/docs/developers/graphql/bid-desk/'
        return [source, source + '/'].map((from) => ({ source: from, destination, permanent: true }))
      }),
      // Only the 16 API pages retired in the corresponding docs release.
      ...[
        'operations/mutations/create-menu',
        'operations/mutations/delete-menu',
        'operations/mutations/reorder-menus',
        'operations/mutations/seed-default-menus',
        'operations/mutations/update-menu',
        'operations/mutations/update-workflow-settings',
        'operations/queries/main-menus',
        'operations/queries/menu-children',
        'operations/queries/menu',
        'operations/queries/menus',
        'types/enums/menu-type',
        'types/inputs/create-menu-input',
        'types/inputs/menu-filters-input',
        'types/inputs/update-menu-input',
        'types/inputs/workflow-settings-input',
        'types/objects/menu',
      ].flatMap((path) => {
        const source = '/docs/api/graphql/' + path
        const section = path.includes('menu')
          ? '2026-11-14--menu-api-removed'
          : '2026-11-10--updateworkflowsettings-removed'
        const destination = '/docs/developers/api-changelog/#' + section
        return [source, source + '/'].map((from) => ({ source: from, destination, permanent: true }))
      }),
      { source: '/changelog', destination: '/docs/developers/api-changelog/', permanent: true },
      // Revenue platform sub-feature pages → main product page
      { source: '/revenue-platform/dealer-portals', destination: '/dealer-portal-software', permanent: true },

      {
        source: '/revenue-platform/spares-portals',
        destination: '/solutions/spare-parts-ecommerce',
        permanent: true,
      },
      { source: '/revenue-platform/sap-integration', destination: '/sap-integration', permanent: true },
    ]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  allowedDevOrigins: ['*.replit.dev', '*.repl.co', '*.kirk.replit.dev'],
}

export default nextConfig
