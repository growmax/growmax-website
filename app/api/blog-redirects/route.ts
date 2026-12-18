import { blogAliases } from '@/blog-aliases'
import { NextRequest, NextResponse } from 'next/server'

export function GET(request: NextRequest) {
  const slug = (request.nextUrl.searchParams.get('slug') || '').replace(/^\/blog\//, '')
  return NextResponse.json(
    { newSlug: blogAliases.get(slug) ?? null },
    {
      headers: { 'Cache-Control': 'public, max-age=300, s-maxage=86400' },
    },
  )
}
