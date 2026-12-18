import { findArticle } from '@/lib/site/articles'
export async function GET(_r: Request, { params }: { params: Promise<{ slug: string }> }) {
  const article = await findArticle((await params).slug)
  return article ? Response.json(article) : Response.json({ error: 'Post not found' }, { status: 404 })
}
