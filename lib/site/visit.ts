import { localWorkspace } from './workflow'

export const previewOrigin = localWorkspace
  ? 'http://127.0.0.1:4811'
  : 'https://growmax-demo-production.up.railway.app'
type Visit = { token: string; expires: number }
let pending: Promise<Visit> | undefined
const storage = 'growmax.visit.v1'
export function forgetVisit() {
  pending = undefined
  try {
    sessionStorage.removeItem(storage)
  } catch {}
}

async function start(): Promise<Visit> {
  let saved: Visit | undefined
  try {
    saved = JSON.parse(sessionStorage.getItem(storage) || 'null')
  } catch {}
  const token = saved && saved.expires > Date.now() && /^[a-f0-9]{64}$/.test(saved.token) ? saved.token : ''
  const response = await fetch(previewOrigin + (token ? '/demo/resume' : '/demo/open'), {
    method: 'POST',
    credentials: 'omit',
    redirect: 'error',
    cache: 'no-store',
    headers: token ? { 'X-Growmax-Preview': '1', 'X-Growmax-Visit': token } : { 'X-Growmax-Preview': '1' },
    signal: AbortSignal.timeout(12000),
  })
  if (token && response.status === 410) {
    forgetVisit()
    return start()
  }
  if (!response.ok) throw Error('The sample workspace is busy. Please retry shortly.')
  const data = await response.json()
  const visit: Visit = { token: token || data.token, expires: data.expires }
  if (!/^[a-f0-9]{64}$/.test(visit.token) || !Number.isFinite(visit.expires)) throw Error('Unavailable')
  try {
    sessionStorage.setItem(storage, JSON.stringify(visit))
  } catch {}
  return visit
}

export function visit() {
  if (!pending)
    pending = start().catch((err) => {
      pending = undefined
      throw err
    })
  return pending
}

// The cross-site frame receives a short-lived demo capability only after both origins and
// the frame window have been checked. It never enters a URL, cookie or analytics event.
export async function connectFrame(frame: HTMLIFrameElement, event: MessageEvent) {
  if (
    localWorkspace ||
    event.origin !== previewOrigin ||
    event.source !== frame.contentWindow ||
    !event.data?.growmaxReady
  )
    return
  const v = await visit()
  frame.contentWindow?.postMessage({ growmaxVisit: v.token }, previewOrigin)
  return v.expires
}
