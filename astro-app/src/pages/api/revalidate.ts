import type { APIRoute } from 'astro';
import { clearQueryCache } from '@utils/loadQuery';
import { postPath } from '@utils/postPath';
import { isValidSanityWebhookSignature, SIGNATURE_HEADER_NAME } from '@utils/webhookSignature';
import {
  SANITY_WEBHOOK_SECRET,
  VERCEL_TOKEN,
  VERCEL_PROJECT_ID,
  VERCEL_TEAM_ID,
  NETLIFY_CACHE_PURGE_TOKEN,
  NETLIFY_SITE_ID,
} from 'astro:env/server';

/**
 * Webhook endpoint for Sanity to trigger cache purge/revalidation.
 *
 * When content is published in Sanity, this webhook:
 * 1. Validates the request using a secret
 * 2. Clears the in-memory Sanity query cache
 * 3. Purges the host CDN's cache for affected URLs
 *
 * Cross-platform: detects Netlify vs Vercel from the env vars present and
 * calls the matching purge API. Both branches can be active simultaneously
 * during the migration comparison phase (set both env-var groups, hit both
 * webhooks via two Sanity webhook configs).
 *
 * Setup in Sanity:
 * 1. Go to sanity.io/manage → Your Project → API → Webhooks
 * 2. Create a webhook for EACH platform you want to keep fresh:
 *    - URL: https://<host>/api/revalidate
 *    - Trigger on: Create, Update, Delete
 *    - Filter: _type in ["post", "blogTopic", "blogAuthor", "blogLandingPage", "page", "eventPage", "integrationPartner", "legalPage", "webinarPage", "reportPage", "customerStory", "homepage", "industry", "industriesLandingPage", "feature", "featuresLandingPage", "featureIndustryList", "solution", "partner", "competitor", "globalStats", "productPage", "productLandingPage", "systemPage", "header", "footer", "siteSettings"]
 *    - Secret: (generate a secure random string)
 *
 * Required env vars per platform:
 *   Netlify: NETLIFY_CACHE_PURGE_TOKEN, NETLIFY_SITE_ID
 *   Vercel:  VERCEL_TOKEN, VERCEL_PROJECT_ID, optionally VERCEL_TEAM_ID
 *   Both:    SANITY_WEBHOOK_SECRET, SITE
 */

const WEBHOOK_SECRET = SANITY_WEBHOOK_SECRET;

// Validate the webhook signature from Sanity. The header is
// "t=<timestamp>,v1=<base64url HMAC of `${t}.${body}`>" (see utils/webhookSignature).
// The previous check compared the whole header to a hex HMAC of the body, which
// never matches what Sanity sends, so every real webhook would have been rejected.
function isValidSignature(body: string, signature: string | null): boolean {
  return isValidSanityWebhookSignature(body, signature, WEBHOOK_SECRET);
}

// Map document types to URL paths for cache invalidation
function getUrlsForDocument(doc: any): string[] {
  const urls: string[] = [];
  const baseUrl = import.meta.env.SITE || '';
  
  switch (doc._type) {
    case 'post':
      if (doc.slug?.current) {
        urls.push(`${baseUrl}${postPath(doc.slug.current)}`);
        // Also invalidate blog listing pages
        urls.push(`${baseUrl}/blog`);
        urls.push(`${baseUrl}/blog/page/*`);
        urls.push(`${baseUrl}/blog/tag/*`);
        urls.push(`${baseUrl}/blog/author/*`);
      }
      break;

    // A tag, an author or the blog settings show on the listing pages and on every post.
    case 'blogTopic':
    case 'blogAuthor':
    case 'blogLandingPage':
      urls.push(`${baseUrl}/blog`);
      urls.push(`${baseUrl}/blog/*`);
      break;
      
    case 'page':
    case 'eventPage':
    case 'legalPage':
    case 'webinarPage':
    case 'reportPage':
      if (doc.slug?.current) {
        urls.push(`${baseUrl}/${doc.slug.current}`);
      }
      break;
      
    case 'customerStory':
      if (doc.slug?.current) {
        urls.push(`${baseUrl}/customers/stories/${doc.slug.current}`);
      }
      break;

    case 'homepage':
      urls.push(`${baseUrl}/`);
      break;
      
    case 'industry':
      if (doc.slug?.current) {
        urls.push(`${baseUrl}/industries/${doc.slug.current}`);
        urls.push(`${baseUrl}/industries`);
      }
      break;

    case 'solution':
      if (doc.slug?.current) {
        urls.push(`${baseUrl}/solutions/${doc.slug.current}`);
      }
      break;

    case 'industriesLandingPage':
      urls.push(`${baseUrl}/industries`);
      break;

    case 'featureIndustryList':
      // Shared list shown by the Feature Industry Selector block, which
      // industry, feature, solution, partner and the industries landing pages can all use.
      urls.push(`${baseUrl}/industries`);
      urls.push(`${baseUrl}/industries/*`);
      urls.push(`${baseUrl}/features`);
      urls.push(`${baseUrl}/features/*`);
      urls.push(`${baseUrl}/solutions/*`);
      urls.push(`${baseUrl}/partners/*`);
      urls.push(`${baseUrl}/partner-program`);
      break;

    case 'partner':
      if (doc.slug?.current) {
        // The program page lives at the site root.
        urls.push(
          doc.slug.current === 'partner-program'
            ? `${baseUrl}/partner-program`
            : `${baseUrl}/partners/${doc.slug.current}`,
        );
      }
      break;

    case 'competitor':
      if (doc.slug?.current) {
        urls.push(`${baseUrl}/competitor/${doc.slug.current}`);
      }
      break;

    case 'feature':
      if (doc.slug?.current) {
        urls.push(`${baseUrl}/features/${doc.slug.current}`);
      }
      break;

    case 'featuresLandingPage':
      urls.push(`${baseUrl}/features`);
      break;

    case 'productLandingPage':
      urls.push(`${baseUrl}/product-launch`);
      break;

    case 'productPage':
      if (doc.slug?.current) {
        urls.push(`${baseUrl}/product-launch/${doc.slug.current}`);
        urls.push(`${baseUrl}/product-launch`);
      }
      break;
      
    case 'integrationPartner': // a card of the Partner Directory block
      urls.push(`${baseUrl}/integrations`);
      break;

    case 'systemPage':
      // "systemPage-404" -> /404. Vercel purges by tag, so cached 404s of any address refresh too.
      urls.push(`${baseUrl}/${String(doc._id).replace(/^systemPage-/, '')}`);
      break;

    case 'header':
    case 'footer':
    case 'siteSettings':
    case 'globalStats': // holds the customer count, used in text on any page
      // Global components - invalidate everything
      urls.push(`${baseUrl}/*`);
      break;
  }
  
  return urls;
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.text();
    const signature = request.headers.get(SIGNATURE_HEADER_NAME);
    
    // Validate webhook signature
    if (!isValidSignature(body, signature)) {
      console.warn('[Revalidate] Invalid webhook signature');
      return new Response(JSON.stringify({ error: 'Invalid signature' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
    const payload = JSON.parse(body);
    const { _type, _id, slug } = payload;
    
    console.log(`[Revalidate] Received webhook for ${_type}:${_id}`);
    
    // Clear the in-memory query cache to ensure fresh data
    clearQueryCache();
    
    // Get URLs to purge
    const urlsToPurge = getUrlsForDocument(payload);
    
    // Purge platform CDN cache. Both branches run independently so a single
    // deploy that has both env-var sets configured will purge both — useful
    // during the Netlify→Vercel comparison window.
    const purgeResults = await Promise.allSettled([
      purgeNetlify(urlsToPurge),
      purgeVercel(urlsToPurge),
    ]);

    const purgedOn: string[] = [];
    purgeResults.forEach((r, i) => {
      const platform = i === 0 ? 'netlify' : 'vercel';
      if (r.status === 'fulfilled' && r.value) purgedOn.push(platform);
      if (r.status === 'rejected') {
        console.error(`[Revalidate] ${platform} purge failed:`, r.reason);
      }
    });

    return new Response(
      JSON.stringify({
        success: true,
        message: `Processed ${_type} update`,
        purgedUrls: urlsToPurge,
        purgedOn,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    );
    
  } catch (error) {
    console.error('[Revalidate] Error processing webhook:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
};

/**
 * Purge Netlify's CDN cache via their instant-purge API.
 * No-op when Netlify env vars are not configured.
 * Returns true on successful purge, false on no-op, throws on API error.
 */
async function purgeNetlify(urls: string[]): Promise<boolean> {
  const token = NETLIFY_CACHE_PURGE_TOKEN;
  const siteId = NETLIFY_SITE_ID;
  if (!token || !siteId || urls.length === 0) return false;

  const res = await fetch(
    `https://api.netlify.com/api/v1/sites/${siteId}/purge`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ paths: urls }),
    }
  );

  if (!res.ok) {
    throw new Error(`Netlify purge ${res.status}: ${await res.text()}`);
  }
  console.log(`[Revalidate] Purged ${urls.length} URLs from Netlify cache`);
  return true;
}

/**
 * Invalidate Vercel's CDN cache by tag.
 * No-op when Vercel env vars are not configured.
 *
 * Vercel purges by cache tag, not by URL. middleware.ts adds
 * `Vercel-Cache-Tag: sanity` to every public page, so marking that tag stale
 * refreshes the whole site: each cached page is re-rendered in the background
 * on its next request. The per-document URL list is therefore only logged.
 *
 * Reference: https://vercel.com/docs/rest-api/reference/endpoints/edge-cache/invalidate-by-tag
 */
async function purgeVercel(urls: string[]): Promise<boolean> {
  const token = VERCEL_TOKEN;
  const projectId = VERCEL_PROJECT_ID;
  const teamId = VERCEL_TEAM_ID; // optional for team-scoped projects
  if (!token || !projectId || urls.length === 0) return false;

  const query = new URLSearchParams({ projectIdOrName: projectId });
  if (teamId) query.set('teamId', teamId);
  const res = await fetch(
    `https://api.vercel.com/v1/edge-cache/invalidate-by-tags?${query}`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ tags: ['sanity'] }),
    }
  );

  if (!res.ok) {
    throw new Error(`Vercel purge ${res.status}: ${await res.text()}`);
  }
  console.log(`[Revalidate] Invalidated Vercel cache tag "sanity" (${urls.length} URLs in payload)`);
  return true;
}
