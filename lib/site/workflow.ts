// Only the loopback preview can open the private sample workspace.
export const showWorkspace = process.env.NEXT_PUBLIC_GROWMAX_PREVIEW === '1'

export function workflow(task: string, home = false) {
  if (showWorkspace) return (home ? '' : '/') + '#try-' + task
  return '/demo?workflow=' + encodeURIComponent(task)
}
