import type { APIRoute } from 'astro';
import { PRODUCTION_BASE } from '@utils/host';
import { isIndexingAllowed } from '@utils/indexing';
import { LINK_PREVIEW_ROBOTS } from '@utils/linkPreview';

/**
 * AI crawlers by name. Some obey only a group with their own name, not "*".
 * They get the same rules as search engines: closed before go-live, open after,
 * as on the live site.
 */
const AI_CRAWLERS = [
  // Search and live answers: these can cite and link to the site.
  'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User',
  'DuckAssistBot', 'MistralAI-User', 'Amazonbot', 'Applebot', 'Meta-ExternalFetcher',
  // Model training.
  'GPTBot', 'ClaudeBot', 'anthropic-ai', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Meta-ExternalAgent',
  'FacebookBot', 'Bytespider', 'cohere-ai', 'AI2Bot', 'ImagesiftBot',
];

const CLOSED = ['Disallow: /'];

/** /_astro (styles and scripts) stays open: search engines render the page with it. */
const OPEN = ['Allow: /', 'Disallow: /api/', 'Disallow: /access', 'Disallow: /debug/', 'Disallow: /qa-*', 'Disallow: /blog/qa-*'];

export const GET: APIRoute = ({ url }) => {
  const open = isIndexingAllowed(url.hostname);
  const rules = open ? OPEN : CLOSED;
  const lines = [
    ...['*', ...AI_CRAWLERS].map((name) => `User-agent: ${name}`),
    ...rules,
    // Closed to search engines, but a shared staging link still shows its preview.
    ...(open ? [] : ['', ...LINK_PREVIEW_ROBOTS.map((name) => `User-agent: ${name}`), 'Allow: /']),
    ...(open ? ['', `Sitemap: ${PRODUCTION_BASE}/sitemap.xml`] : []),
  ];
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
