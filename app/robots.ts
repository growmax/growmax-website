import type { MetadataRoute } from 'next'
import { BASE_URL } from '@/lib/seo/indexableRoutes'

const disallow = ['/admin', '/api/']

// A named group does not inherit the '*' group, so it repeats the same disallow list.
const aiCrawlers = [
  // OpenAI: search index, user-triggered browsing, training
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  // Anthropic: search index, user-triggered fetches, training
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot',
  // Perplexity: index and user-triggered fetches
  'PerplexityBot',
  'Perplexity-User',
  // Google Gemini / AI Overviews grounding, Apple Intelligence, Amazon, Meta, Mistral, DuckDuckGo
  'Google-Extended',
  'Applebot-Extended',
  'Amazonbot',
  'meta-externalagent',
  'MistralAI-User',
  'DuckAssistBot',
  // Common Crawl feeds many open models
  'CCBot',
  'GrokBot',
  'Googlebot',
  'bingbot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      { userAgent: aiCrawlers, allow: '/', disallow },
    ],
    // The docs at /docs keep their own sitemap.
    sitemap: [BASE_URL + '/sitemap.xml', BASE_URL + '/docs/sitemap.xml'],
  }
}
