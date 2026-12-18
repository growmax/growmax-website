import { BASE_URL } from './indexableRoutes'

// IndexNow verifies site control by downloading this public file from the host.
export const proofPath = '/9265a96f9e30bd0f3d6ee05f3499ca1b.txt'
export const key = proofPath.slice(1, -4)
export function notification(paths: string[]) {
  const unique = [...new Set(paths)]
  if (!unique.length || unique.length > 10000) throw Error('Empty or oversized notification')
  const urlList = unique.map((path) => {
    const url = new URL(path, BASE_URL)
    if (
      url.origin !== BASE_URL ||
      url.pathname !== path ||
      url.search ||
      url.hash ||
      !/^\/[a-z0-9_/-]*$/i.test(path) ||
      /^\/(admin|api|signup)(\/|$)/.test(path) ||
      path.includes('//')
    )
      throw Error('Expected a canonical public page path')
    return url.href
  })
  return { host: new URL(BASE_URL).host, key, keyLocation: BASE_URL + proofPath, urlList }
}

export async function notifySearch(paths: string[]) {
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(notification(paths)),
    signal: AbortSignal.timeout(10000),
    redirect: 'error',
  })
  if (![200, 202].includes(response.status)) throw Error('IndexNow HTTP ' + response.status)
  return response.status
}
