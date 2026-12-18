import { guide } from '@/lib/seo/llms'

export const revalidate = 3600
export const dynamic = 'force-static'
export async function GET() {
  return new Response(await guide(true), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', Link: '</llms.txt>; rel="describedby"' },
  })
}
