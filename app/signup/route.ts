import { signupUrl } from '@/lib/site/signup'

// Preserve old bookmarks without forwarding private form values or unknown query strings.
export function GET(request: Request) {
  return Response.redirect(signupUrl(new URL(request.url).searchParams.get('plan')), 308)
}
