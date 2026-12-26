import type { MiddlewareHandler } from 'astro';
import { resolveAbTest, resolveComponentAbTest, resolveGeo } from './utils/experiments';
import { isValidPreviewCookieValue, PREVIEW_COOKIE } from '@utils/previewSession';
import {
  ACCESS_COOKIE,
  isAccessExempt,
  isSiteAccessConfigured,
  isValidAccessCookieValue,
  safeNextPath,
} from '@utils/siteAccess';
import { GEO_VARY_HEADER } from '@utils/geo';
import { isLinkPreviewBot, linkPreviewResponse } from '@utils/linkPreview';
import { systemPagePath } from '@components/systemPage/options';

// Enable logging in development to see caching behavior
const DEBUG_CACHE = import.meta.env.DEV;

// Custom request header that the CDN keys cache entries on (via response Vary).
// See computeAbVariant + AB_VARIANT_BUCKETS below.
const AB_VARIANT_HEADER = 'x-ab-variant';
const AB_VARIANT_BUCKETS = 10; // coarse-grain bucketValue floats so cache shards stay small

/**
 * Discretize the AB context into a short, deterministic string so two visitors
 * in the same variant produce the same value (and therefore the same CDN cache
 * key). Format: `g<0|1>-h<0..9>` (20 possible combinations max — bounded cache
 * fan-out per URL).
 *
 * Why not vary on the raw cookie values? Because `ab-headingComposition`
 * stores `Math.random()` as a float — every visitor has a unique value, which
 * would produce per-visitor cache entries (~useless). Discretising fixes that.
 *
 * Returns null when no AB context is available (e.g. asset routes).
 */
function computeAbVariant(locals: App.Locals): string | null {
  const ab = locals.abTest;
  const hc = locals.abTestHeadingComposition;
  if (!ab && !hc) return null;

  const parts: string[] = [];
  if (ab?.userGroup) {
    parts.push(`g${ab.userGroup === 'control' ? '0' : '1'}`);
  }
  if (hc) {
    const bucket = Math.min(
      Math.floor(hc.bucketValue * AB_VARIANT_BUCKETS),
      AB_VARIANT_BUCKETS - 1
    );
    parts.push(`h${bucket}`);
  }
  return parts.length > 0 ? parts.join('-') : null;
}

/**
 * Append a value to a multi-valued header (e.g. Vary), avoiding duplicates.
 */
function appendHeader(headers: Headers, name: string, value: string): void {
  const existing = headers.get(name);
  if (!existing) {
    headers.set(name, value);
    return;
  }
  const tokens = existing.split(',').map((t) => t.trim().toLowerCase());
  if (tokens.includes(value.toLowerCase())) return;
  headers.set(name, `${existing}, ${value}`);
}

/**
 * Middleware for adding caching headers to responses
 * and assigning A/B test cookies to new visitors.
 */
function applyPrivateCache(response: Response): void {
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('CDN-Cache-Control', 'private, no-store');
  response.headers.set('Netlify-CDN-Cache-Control', 'private, no-store');
}

// Every public page carries this tag so /api/revalidate can mark the whole
// site stale on Vercel after a publish (Vercel purges by tag, not by URL).
const VERCEL_CACHE_TAG = 'sanity';

const ASSET_RE = /\.(js|css|png|jpg|jpeg|gif|webp|avif|svg|woff|woff2|ttf|eot)$/;

// sitemap.xml, rss.xml, robots.txt, llms.txt: the same for every visitor, so no A/B
// cookies (a response that sets a cookie is not kept by the CDN).
const SITE_FILE_RE = /\.(xml|txt)$/;

const handle: MiddlewareHandler = async (context, next) => {
  const url = new URL(context.request.url);

  // Block _debug routes in production
  if (url.pathname.startsWith('/_debug') && !import.meta.env.DEV) {
    return new Response(null, { status: 404 });
  }

  // Set for a link-preview bot (Slack, Facebook, X...): it gets the page's preview
  // tags only, or this sign-in address when there are none.
  let previewOnlySignIn: string | undefined;

  // Staging gate. Off until the allowlist, password, and signing secret are all set,
  // so a half-configured deploy cannot lock the site. Pages are not CDN-cached
  // while the gate is on, or a cached copy could be served without this check.
  if (isSiteAccessConfigured() && !isAccessExempt(url.pathname)) {
    // The access cookie is SameSite=Lax, so it is not sent inside the Studio
    // Presentation iframe. A valid signed preview cookie (SameSite=None) lets
    // editors through there.
    const signedIn =
      isValidAccessCookieValue(context.cookies.get(ACCESS_COOKIE)?.value) ||
      isValidPreviewCookieValue(context.cookies.get(PREVIEW_COOKIE)?.value);
    if (!signedIn) {
      const nextPath = safeNextPath(url.pathname + url.search);
      const signIn = `/access?next=${encodeURIComponent(nextPath)}`;
      if (url.pathname.startsWith('/api/') || !isLinkPreviewBot(context.request)) {
        return context.redirect(signIn);
      }
      previewOnlySignIn = signIn;
    }
  }

  // Resolve A/B test data BEFORE rendering so pages can read it from locals
  if (!url.pathname.startsWith('/api/') && !ASSET_RE.test(url.pathname) && !SITE_FILE_RE.test(url.pathname)) {
    const { userGroup, userId, isNew } = resolveAbTest(context.request);
    context.locals.abTest = { userGroup, userId, isNew };

    const hcTest = resolveComponentAbTest('headingComposition', context.request);
    context.locals.abTestHeadingComposition = hcTest;

    context.locals.geo = resolveGeo(context.request);

    // Inject a deterministic AB-variant header on the REQUEST before passing
    // control downstream. On Vercel, this middleware compiles to an Edge
    // Function (`edgeMiddleware: true`) that runs before the CDN cache lookup,
    // so a header set here participates in cache-key computation via the
    // `Vary: x-ab-variant` response header set further down.
    //
    // On Netlify this header is simply visible to the SSR function — Netlify
    // uses its own `Netlify-Vary` directive for cache sharding, so this is a
    // no-op there (and harmless).
    const variant = computeAbVariant(context.locals);
    if (variant) {
      context.request.headers.set(AB_VARIANT_HEADER, variant);
    }
  }

  const response = await next();

  if (previewOnlySignIn) {
    return (await linkPreviewResponse(response)) ?? context.redirect(previewOnlySignIn);
  }

  // A page that answers with an empty error (e.g. `new Response(null, { status: 403 })`)
  // gets the matching System Page. Astro does this itself for 404 and 500.
  if (!response.body && context.request.method === 'GET' && !url.pathname.startsWith('/api/')) {
    const errorPage = systemPagePath(response.status);
    if (errorPage) return context.rewrite(errorPage);
  }

  // Pages that render region-specific HTML (e.g. a Logo Carousel showing the
  // visitor's regional logos) set locals.geoVary in their frontmatter. Vercel's
  // edge adds X-Vercel-IP-Country to the request BEFORE the CDN cache lookup,
  // so varying on it gives each country its own cache entry. Only these pages
  // pay the cache fan-out; every other page keeps one entry per URL.
  if (context.locals.geoVary) {
    appendHeader(response.headers, 'Vary', GEO_VARY_HEADER);
  }

  // Set cookies for new visitors after the response is created
  if (context.locals.abTest?.isNew) {
    const { userGroup, userId } = context.locals.abTest;
    const cookieValue = JSON.stringify({ userGroup, userId });
    response.headers.append(
      'Set-Cookie',
      `ab-test=${encodeURIComponent(cookieValue)}; Path=/; Max-Age=31536000; SameSite=Lax`
    );
  }
  if (context.locals.abTestHeadingComposition?.isNew) {
    const { bucketValue } = context.locals.abTestHeadingComposition;
    response.headers.append(
      'Set-Cookie',
      `ab-headingComposition=${bucketValue}; Path=/; Max-Age=31536000; SameSite=Lax`
    );
  }
  
  // Check if this is a preview/draft mode request
  // Signed draft-mode cookie (utils/previewSession.ts); forged or expired → not preview.
  const isPreview = isValidPreviewCookieValue(context.cookies.get(PREVIEW_COOKIE)?.value);
  
  // Don't cache preview/draft content or API routes
  if (isPreview || url.pathname.startsWith('/api/')) {
    response.headers.set('Cache-Control', 'private, no-cache, no-store, must-revalidate');
    // Explicitly tell Netlify CDN not to cache preview/API responses
    response.headers.set('Netlify-CDN-Cache-Control', 'private, no-cache, no-store, must-revalidate');
    if (DEBUG_CACHE) {
      console.log(`[Cache] ${url.pathname} → NO CACHE (${isPreview ? 'preview mode' : 'API route'})`);
    }
    return response;
  }
  
  const isAsset = /\.(js|css|png|jpg|jpeg|gif|webp|avif|svg|woff|woff2|ttf|eot)$/.test(url.pathname);

  // Errors other than 404 are temporary or personal: never keep a copy. A missing
  // asset may appear with the next deploy, so its 404 is not kept either.
  if (response.status >= 400 && (response.status !== 404 || isAsset)) {
    applyPrivateCache(response);
    return response;
  }

  // Cache static assets aggressively (1 year)
  if (isAsset) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    if (DEBUG_CACHE) {
      console.log(`[Cache] ${url.pathname} → STATIC ASSET (1 year)`);
    }
    return response;
  }
  
  // Cookies that legitimately change page content (A/B test buckets).
  // Listing them in Netlify-Vary tells the Netlify CDN to (a) shard cache by these
  // cookie values and (b) IGNORE every other cookie when computing the cache key.
  // Without this, any cookie on the request (HubSpot __hstc, Facebook _fbp, GTM
  // _gcl_au, etc.) causes the durable cache to bypass entirely → 800ms+ TTFB.
  const NETLIFY_VARY = 'query,cookie=ab-test|ab-headingComposition';

  // CDN-Cache-Control is the IETF standard header Vercel (and other modern CDNs)
  // respect for edge caching, independent of the browser-facing Cache-Control.
  // We mirror the Netlify-CDN-Cache-Control values so both platforms cache the
  // same way. The Netlify-only `durable` flag is omitted because it has no
  // standard equivalent — Vercel's cache is naturally durable across deploys.
  //
  // AB-variant cache sharding on Vercel is handled via the `x-ab-variant`
  // request header (set above) + `Vary: x-ab-variant` in the response (set per
  // SSR branch below). The header value is discretized so cache fan-out per
  // URL stays bounded (≤ 20 entries) — see computeAbVariant.
  const CDN_CACHE_BLOG = 'public, max-age=3600, stale-while-revalidate=86400';
  const CDN_CACHE_PAGE = 'public, max-age=300, stale-while-revalidate=3600';

  // Blog index - cache like blog posts (was falling through to generic 5min rule)
  if (url.pathname === '/blog' || url.pathname === '/blog/') {
    response.headers.set(
      'Cache-Control',
      'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400'
    );
    // Netlify CDN-specific header: tells Netlify Edge to cache independently of browser Cache-Control
    // Without this, Netlify may not cache SSR responses at the CDN layer, causing every request
    // to hit the origin serverless function (cold start + Sanity API call = slow TTFB)
    response.headers.set(
      'Netlify-CDN-Cache-Control',
      'public, max-age=3600, stale-while-revalidate=86400, durable'
    );
    response.headers.set('Netlify-Vary', NETLIFY_VARY);
    response.headers.set('CDN-Cache-Control', CDN_CACHE_BLOG);
    response.headers.set('Vercel-Cache-Tag', VERCEL_CACHE_TAG);
    appendHeader(response.headers, 'Vary', AB_VARIANT_HEADER);
    if (DEBUG_CACHE) {
      console.log(`[Cache] ${url.pathname} → BLOG INDEX (5min browser, 1hr CDN)`);
    }
    return response;
  }

  // Blog posts - cache longer since they change less frequently
  if (url.pathname.startsWith('/blog/')) {
    response.headers.set(
      'Cache-Control',
      'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400'
    );
    response.headers.set(
      'Netlify-CDN-Cache-Control',
      'public, max-age=3600, stale-while-revalidate=86400, durable'
    );
    response.headers.set('Netlify-Vary', NETLIFY_VARY);
    response.headers.set('CDN-Cache-Control', CDN_CACHE_BLOG);
    response.headers.set('Vercel-Cache-Tag', VERCEL_CACHE_TAG);
    appendHeader(response.headers, 'Vary', AB_VARIANT_HEADER);
    if (DEBUG_CACHE) {
      console.log(`[Cache] ${url.pathname} → BLOG POST (5min browser, 1hr CDN)`);
    }
    return response;
  }

  // Other pages (landing pages, industries, etc.)
  response.headers.set(
    'Cache-Control',
    'public, max-age=60, s-maxage=300, stale-while-revalidate=3600'
  );
  // Netlify CDN caches for 5 min with 1hr stale-while-revalidate
  // 'durable' flag tells Netlify to persist cache across deploys (safe because webhook purges on content change)
  response.headers.set(
    'Netlify-CDN-Cache-Control',
    'public, max-age=300, stale-while-revalidate=3600, durable'
  );
  response.headers.set('Netlify-Vary', NETLIFY_VARY);
  response.headers.set('CDN-Cache-Control', CDN_CACHE_PAGE);
  response.headers.set('Vercel-Cache-Tag', VERCEL_CACHE_TAG);
  appendHeader(response.headers, 'Vary', AB_VARIANT_HEADER);
  if (DEBUG_CACHE) {
    console.log(`[Cache] ${url.pathname} → PAGE (1min browser, 5min CDN)`);
  }

  return response;
};

/**
 * Entry point. While the staging gate is on, private cache headers are applied
 * LAST so the per-route public CDN headers above cannot overwrite them (a public
 * copy would be served to visitors without the cookie, because CDN hits never
 * reach the middleware).
 */
export const onRequest: MiddlewareHandler = async (context, next) => {
  const response = (await handle(context, next)) as Response;
  if (response && isSiteAccessConfigured() && !ASSET_RE.test(new URL(context.request.url).pathname)) {
    applyPrivateCache(response);
    response.headers.delete('Netlify-Vary');
  }
  return response;
};
