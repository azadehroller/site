import type { APIRoute } from 'astro';
import { resolveGeoFromRequest } from '@utils/geo';

/**
 * GET /api/geo → `{ "country": "AU" }` (or `null` when unknown).
 *
 * The visitor's own country from Vercel's `x-vercel-ip-country` (header rules
 * in utils/geo.ts). Used by the Booking Form scheduler after a submission, so
 * the page itself stays cacheable and never varies by country. Never cached:
 * the answer is per visitor. Returns nothing else about the request.
 */
export const prerender = false;

const NO_STORE = 'private, no-store, max-age=0';

export const GET: APIRoute = ({ request }) => {
  const { countryCode } = resolveGeoFromRequest(request);
  const country = /^[A-Z]{2}$/.test(countryCode) && countryCode !== 'XX' ? countryCode : null;

  return new Response(JSON.stringify({ country }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': NO_STORE,
      'CDN-Cache-Control': NO_STORE,
      'X-Robots-Tag': 'noindex',
    },
  });
};
