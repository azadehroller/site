/**
 * Single source of truth for the System Pages: the 404 page and the other
 * error pages, all in the live 404 design.
 *
 * Read by the Astro pages, the middleware and the Studio. The headings here
 * are the fallback for a page without a Sanity document, or when Sanity
 * cannot be reached.
 */
export const SYSTEM_PAGES = [
  { code: '400', title: 'Bad request', heading: 'Bad request.' },
  { code: '401', title: 'Sign in required', heading: 'Please sign in first.' },
  { code: '403', title: 'Access denied', heading: 'Access denied.' },
  { code: '404', title: 'Page not found', heading: 'Page not found.' },
  { code: '410', title: 'Page removed', heading: 'This page has been removed.' },
  { code: '429', title: 'Too many requests', heading: 'Too many requests.' },
  { code: '500', title: 'Server error', heading: 'Something went wrong.' },
  { code: '503', title: 'Service unavailable', heading: 'We’ll be back soon.' },
] as const;

export const SYSTEM_PAGE_DEFAULTS = {
  linkLabel: 'Go Home',
  linkHref: '/',
} as const;

export const SYSTEM_PAGE_LIMITS = {
  headingMax: 60,
  linkLabelMax: 40,
} as const;

export type SystemPageCode = (typeof SYSTEM_PAGES)[number]['code'];

/** One document per code, with a fixed id. */
export const systemPageId = (code: SystemPageCode) => `systemPage-${code}`;

/** Astro shows 404.astro and 500.astro by itself; the middleware shows the others. */
export function systemPagePath(status: number): string | null {
  if (status === 404 || status === 500) return null;
  return SYSTEM_PAGES.some(({ code }) => code === String(status)) ? `/${status}` : null;
}
