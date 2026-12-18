import { gscIndexingRedirects } from './gsc-indexing-redirects'

// Legacy DB rows used full paths as keys. All 95 are active canonical articles.
// Only retired slugs belong in the static redirect manifest.
export const indexingRedirects = [
  ...gscIndexingRedirects,
  {
    source: '/blog/integrating-third-party-apps-sap-ecc',
    destination:
      '/blog/transforming-your-digital-landscape-integrating-third-party-applications-with-sap-ecc-through-sap-connector',
    permanent: true,
  },
]
export const blogAliases = new Map(
  indexingRedirects
    .filter((r) => r.source.startsWith('/blog/') && r.destination.startsWith('/blog/'))
    .map((r) => [r.source.slice(6), r.destination.slice(6)]),
)
