// The public site embeds only the isolated service. Never point it at an account or regional API.
export const localWorkspace = process.env.NEXT_PUBLIC_GROWMAX_PREVIEW === '1'
export const showWorkspace =
  localWorkspace ||
  (process.env.NEXT_PUBLIC_SITE_PREVIEW !== '1' && process.env.NEXT_PUBLIC_GROWMAX_WORKSPACE !== 'off')
const tours = new Set(
  'overview customer products draft quote enquiry minori order orders payment invoice stock supply attention reorder quiet'.split(
    ' ',
  ),
)

export function workflow(task: string, home = false) {
  if (task === 'sap') return '/sap-integration#sample-order'
  if (task === 'collections') task = 'invoice'
  if (showWorkspace && tours.has(task)) return (home ? '' : '/') + '#try-' + task
  return '/pricing'
}
