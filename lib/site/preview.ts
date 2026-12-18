// Protect public previews even when hosting has inherited production variables.
export const preview =
  process.env.VERCEL_ENV === 'preview' ||
  process.env.GROWMAX_PREVIEW === '1' ||
  process.env.NEXT_PUBLIC_GROWMAX_UAT === '1' ||
  process.env.NEXT_PUBLIC_GROWMAX_PREVIEW === '1'
