import { gscIndexingRedirects } from './gsc-indexing-redirects'

// Legacy DB rows used full paths as keys. All 95 are active canonical articles.
// Only retired slugs belong in the static redirect manifest.
export const indexingRedirects = [
  ...gscIndexingRedirects,
  ...['/blog/just-in-', '/blog/just-in-time-inventory-'].map((source) => ({
    source,
    destination: '/blog/just-in-time-inventory-jit',
    permanent: true,
  })),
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
