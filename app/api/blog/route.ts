import { articles } from '@/lib/site/articles'
export const revalidate = false
export const dynamic = 'force-static'
export async function GET() {
  return Response.json(await articles(true))
}
