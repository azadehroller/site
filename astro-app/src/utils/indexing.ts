import { isProductionHost } from './host';

/**
 * May search engines and AI crawlers read this host?
 *
 * No, until go-live: PUBLIC_ALLOW_INDEXING must be "true" AND the request must be
 * on the live domain, so staging and preview deploys can never be opened by mistake.
 * Read by the robots meta (Layout.astro) and by /robots.txt.
 *
 * vercel.json sends its own `X-Robots-Tag: noindex` header on every address. At
 * go-live, remove that header as well (docs/ia/seo.md, "Go-live").
 */
export const isIndexingAllowed = (hostname: string): boolean =>
  import.meta.env.PUBLIC_ALLOW_INDEXING === 'true' && isProductionHost(hostname);

/** The robots meta of one page. `noIndex` is the page's "Hide from Search Engines" switch. */
export function robotsContent(hostname: string, noIndex?: boolean): string {
  if (!isIndexingAllowed(hostname)) return 'noindex, nofollow, noarchive, nosnippet';
  // "follow" keeps the links of a hidden page useful to the pages they point at.
  if (noIndex) return 'noindex, follow';
  return 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
}
