// /src/lib/loadQuery.ts
import { sanityClient } from 'sanity:client' // provided by @sanity/astro
import { SANITY_API_READ_TOKEN } from 'astro:env/server'
import type { QueryParams } from 'sanity'
import type { ClientPerspective } from '@sanity/client'
import { CUSTOMER_COUNT_FALLBACK, cleanCount, replaceCustomerCount } from '@utils/customerCount'
import { isPreviewRequest, PERSPECTIVE_COOKIE, readCookie } from '@utils/previewSession'

// A perspective name: "drafts", "published", "raw" or a release id.
const PERSPECTIVE_NAME = /^[A-Za-z0-9._-]{1,128}$/
const MAX_STACKED_PERSPECTIVES = 20

/**
 * Parse the `sanity-preview-perspective` cookie. Studio writes either:
 *   - a plain string: "drafts" | "published" | "<releaseId>"
 *   - or a JSON-encoded array (stacked perspectives for content releases):
 *     '["summer-drop","drafts","published"]'
 * Anything else (malformed, unexpected characters, oversized) is ignored and
 * the caller falls back to "drafts".
 */
function parsePerspectiveCookie(value: string | undefined): ClientPerspective | undefined {
  if (!value) return undefined
  const trimmed = value.trim()
  if (!trimmed) return undefined
  if (trimmed.startsWith('[')) {
    try {
      const arr = JSON.parse(trimmed)
      if (
        Array.isArray(arr) &&
        arr.length > 0 &&
        arr.length <= MAX_STACKED_PERSPECTIVES &&
        arr.every((p) => typeof p === 'string' && PERSPECTIVE_NAME.test(p))
      ) {
        return arr as ClientPerspective
      }
    } catch {
      // malformed JSON → ignored below
    }
    return undefined
  }
  return PERSPECTIVE_NAME.test(trimmed) ? (trimmed as ClientPerspective) : undefined
}

/**
 * You MUST set this on the server (no PUBLIC_):
 * SANITY_API_READ_TOKEN=<Viewer token>
 * It's declared in astro.config.mjs (`env.schema`) and read at request time.
 */
const visualEditingEnabled =
  String(import.meta.env.PUBLIC_SANITY_VISUAL_EDITING_ENABLED) === 'true'
const token = SANITY_API_READ_TOKEN

// Simple in-memory cache for published content
// This dramatically speeds up navigation by avoiding repeated API calls
type CacheEntry<T> = {
  data: T
  timestamp: number
  revalidating?: boolean // Flag to prevent duplicate background revalidations
}

const queryCache = new Map<string, CacheEntry<any>>()

// Tiered cache TTL configuration
// Different content types have different update frequencies
const CACHE_TTL_CONFIG = {
  // Global components (header/footer/chatbot) change infrequently
  global: import.meta.env.DEV ? 60 * 1000 : 30 * 60 * 1000, // 30 min in prod
  // Page content (homepage, etc.) changes more often
  page: import.meta.env.DEV ? 60 * 1000 : 10 * 60 * 1000, // 10 min in prod
  // Default for other queries
  default: import.meta.env.DEV ? 60 * 1000 : 5 * 60 * 1000, // 5 min in prod
}

// Get cache TTL based on query type
function getCacheTTL(queryType?: string): number {
  if (queryType && queryType in CACHE_TTL_CONFIG) {
    return CACHE_TTL_CONFIG[queryType as keyof typeof CACHE_TTL_CONFIG]
  }
  return CACHE_TTL_CONFIG.default
}

// Generate a cache key from query + params
function getCacheKey(query: string, params?: QueryParams): string {
  return `${query}::${JSON.stringify(params || {})}`
}

// Clear expired cache entries periodically
// Uses the longest TTL to ensure we don't delete entries prematurely
function cleanCache() {
  const now = Date.now()
  const maxTTL = Math.max(...Object.values(CACHE_TTL_CONFIG))
  for (const [key, entry] of queryCache.entries()) {
    if (now - entry.timestamp > maxTTL) {
      queryCache.delete(key)
    }
  }
}

// Run cache cleanup every minute
if (typeof setInterval !== 'undefined') {
  setInterval(cleanCache, 60 * 1000)
}

type LoadQueryArgs = {
  query: string
  params?: QueryParams
  request?: Request // pass Astro's request in from pages/load functions
  queryType?: 'global' | 'page' | 'default' // Query type for tiered caching
}

type LoadQueryResult<T> = { data: T; perspective: ClientPerspective }

/**
 * Load content for a page. Everything visitors read comes through here (the
 * chatbot is the one exception, see sanityCmsContent.ts), so this is the one
 * place that swaps `{customerCount}`.
 */
export async function loadQuery<T>(args: LoadQueryArgs): Promise<LoadQueryResult<T>> {
  const { data, perspective } = await fetchQuery<T>(args)
  return { data: await withCustomerCount(data, args.request), perspective }
}

const CUSTOMER_COUNT_QUERY = `*[_type == "globalStats"][0].customerCount`

/**
 * Swap `{customerCount}` for the number in Global Stats, read in the same
 * perspective as the request. The number is only fetched when the data uses it,
 * and the query cache keeps the original text, so a new number does not wait for
 * each page's own cache to expire.
 */
export async function withCustomerCount<T>(data: T, request?: Request): Promise<T> {
  const usesCount = replaceCustomerCount(data, '') !== data
  return usesCount ? replaceCustomerCount(data, await getCustomerCount(request)) : data
}

async function getCustomerCount(request?: Request): Promise<string> {
  try {
    const { data } = await fetchQuery<string | null>({ query: CUSTOMER_COUNT_QUERY, request })
    const count = cleanCount(data)
    if (count) return count
    console.warn('[loadQuery] No customer count in Global Stats, using the fallback')
  } catch (err) {
    console.error('[loadQuery] Could not load the customer count, using the fallback:', err)
  }
  return CUSTOMER_COUNT_FALLBACK
}

async function fetchQuery<T>({
  query,
  params,
  request,
  queryType
}: LoadQueryArgs): Promise<LoadQueryResult<T>> {
  // Detect preview from the signed cookie set by /api/draft-mode/enable.
  // A missing, forged or expired cookie means a normal (published) request.
  const cookieHeader = request?.headers.get('cookie') || ''
  const isPreview = isPreviewRequest(cookieHeader)

  // Read the perspective the Studio is currently showing (set by the enable
  // endpoint from studioPreviewPerspective, and updated client-side by the
  // VisualEditing component's onPerspectiveChange handler). Falls back to
  // 'drafts' so existing preview sessions don't break before the cookie exists.
  // Only used when isPreview is true.
  const perspectiveCookie = readCookie(cookieHeader, PERSPECTIVE_COOKIE)

  // Debug logging (only in development)
  if (import.meta.env.DEV) {
    console.log('[loadQuery] Preview mode:', {
      isPreview,
      visualEditingEnabled,
      hasToken: !!token,
      perspectiveCookie,
    })
  }

  if (visualEditingEnabled && isPreview && !token) {
    throw new Error(
      'SANITY_API_READ_TOKEN is required to read drafts when Visual Editing is enabled.'
    )
  }

  const perspective: ClientPerspective = isPreview
    ? (parsePerspectiveCookie(perspectiveCookie) ?? 'drafts')
    : 'published'
  const cacheTTL = getCacheTTL(queryType)
  const staleTime = cacheTTL * 2 // Serve stale for 2x TTL

  // For published content, check cache first
  if (!isPreview) {
    const cacheKey = getCacheKey(query, params)
    const cached = queryCache.get(cacheKey)

    if (cached) {
      const age = Date.now() - cached.timestamp

      // Cache hit - serve immediately
      if (age < cacheTTL) {
        if (import.meta.env.DEV) {
          console.log(`[loadQuery] CACHE HIT (${queryType || 'default'}, age=${Math.round(age / 1000)}s, TTL=${Math.round(cacheTTL / 1000)}s):`, cacheKey.substring(0, 50) + '...')
        }
        return { data: cached.data as T, perspective }
      }

      // Stale but acceptable - serve stale and revalidate in background
      if (age < staleTime && !cached.revalidating) {
        if (import.meta.env.DEV) {
          console.log(`[loadQuery] STALE-WHILE-REVALIDATE (${queryType || 'default'}, age=${Math.round(age / 1000)}s):`, cacheKey.substring(0, 50) + '...')
        }

        // Mark as revalidating to prevent duplicate requests
        cached.revalidating = true

        // Background revalidation (don't await)
        // IMPORTANT: Preserve stega in background revalidation for visual editing
        // Note: this block only runs for !isPreview (published cache path), so stega is
        // always off here regardless of perspective.
        sanityClient.fetch<T>(query, params ?? {}, {
          perspective,
          stega: false,
          useCdn: true,
        }).then(result => {
          // Update cache with fresh data
          queryCache.set(cacheKey, {
            data: result,
            timestamp: Date.now(),
            revalidating: false
          })
          if (import.meta.env.DEV) {
            console.log(`[loadQuery] Background revalidation complete:`, cacheKey.substring(0, 50) + '...')
          }
        }).catch(err => {
          console.error('[loadQuery] Background revalidation failed:', err)
          // Reset revalidating flag on error so we can retry later
          if (cached) {
            cached.revalidating = false
          }
        })

        // Return stale data immediately
        return { data: cached.data as T, perspective }
      }
    }
  }

  const startTime = Date.now()

  const result = await sanityClient.fetch<T>(query, params ?? {}, {
    perspective,
    // Only enable stega when actually in preview mode. Otherwise, it pollutes strings
    // (e.g. alt text) with invisible Unicode used for click-to-edit.
    // Pass studioUrl explicitly so stega-encoded links point to the correct Studio host,
    // not the build-time default (which may be localhost:3333 on Vercel).
    stega: visualEditingEnabled && isPreview
      ? {
          enabled: true,
          studioUrl: import.meta.env.DEV
            ? 'http://localhost:3333'
            : (import.meta.env.PUBLIC_SANITY_STUDIO_URL || ''),
        }
      : false,
    // Content Source Maps: lets Studio resolve clicks on stega-encoded text
    // back to the exact array `_key` path in the source document. Without this,
    // the overlay scanner has only the hand-rolled `data-sanity` attributes to
    // go on, which is fragile across perspective switches. Only needed in
    // preview — published responses don't carry source maps to clients.
    resultSourceMap: visualEditingEnabled && isPreview ? 'withKeyArraySelector' : false,
    // Use token only when you actually need to read drafts
    ...(isPreview && token ? { token } : {}),
    // Use CDN for published content (faster, cached globally)
    // Only bypass CDN in preview mode when we need fresh draft data
    useCdn: !isPreview,
  })

  const duration = Date.now() - startTime

  if (import.meta.env.DEV) {
    console.log(`[loadQuery] Fetched in ${duration}ms (${queryType || 'default'}, TTL=${cacheTTL}ms):`, query.substring(0, 50) + '...')
  }

  // Cache the result for published content
  if (!isPreview) {
    const cacheKey = getCacheKey(query, params)
    queryCache.set(cacheKey, {
      data: result,
      timestamp: Date.now(),
      revalidating: false
    })
  }

  return { data: result, perspective }
}

// Export function to manually clear cache (useful for webhooks)
export function clearQueryCache() {
  queryCache.clear()
  console.log('[loadQuery] Cache cleared')
}
