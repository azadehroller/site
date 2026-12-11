/**
 * A/B Testing utilities for Astro
 * Mirrors the Next.js implementation pattern from @sanity/personalization-plugin
 */

import { resolveGeoFromRequest, type GeoData } from './geo';

type Experiment = Record<
  string,
  { label: string; variants: { id: string; label: string }[] }
>;

export type AbTestData = {
  userGroup: string;
  userId: string;
  isNew: boolean;
};

// Must match the experiments configured in studio/sanity.config.ts
const EXPERIMENTS: Experiment = {
  'homepage-title': {
    label: 'Homepage Title',
    variants: [
      { id: 'control', label: 'Control' },
      { id: 'variant', label: 'Variant' },
    ],
  },
};

const AB_TEST_COOKIE = 'ab-test';

function parseAbTestCookie(
  request: Request
): { userGroup: string; userId: string } | undefined {
  const cookieHeader = request.headers.get('cookie') || '';
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${AB_TEST_COOKIE}=([^;]+)`));
  if (!match) return undefined;
  try {
    return JSON.parse(decodeURIComponent(match[1]));
  } catch {
    return undefined;
  }
}

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Resolve the A/B test assignment from the cookie, or create a new one.
 * Called from middleware BEFORE page rendering so the data is immediately
 * available via Astro.locals on the very first page load.
 */
export function resolveAbTest(request: Request): AbTestData {
  const existing = parseAbTestCookie(request);
  if (existing) {
    return { ...existing, isNew: false };
  }
  return {
    userGroup: Math.random() > 0.5 ? 'control' : 'variant',
    userId: generateUUID(),
    isNew: true,
  };
}

/**
 * Get the variant object for a given experiment using data from Astro.locals.
 */
export function getExperimentValue(
  experimentName: string,
  abTest: AbTestData
): { variant: { id: string; label: string } | undefined } {
  const experiment = EXPERIMENTS[experimentName];
  if (!experiment) return { variant: undefined };
  return {
    variant: experiment.variants.find((v) => v.id === abTest.userGroup),
  };
}

// ---------------------------------------------------------------------------
// Component-level A/B testing
// ---------------------------------------------------------------------------

export type ComponentAbTestData = {
  bucketValue: number;
  isNew: boolean;
};

function parsePlainCookie(name: string, request: Request): string | undefined {
  const cookieHeader = request.headers.get('cookie') || '';
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

/**
 * Resolve a component-level A/B test cookie.
 * The cookie stores a random float [0,1) that is reused to bucket users into
 * whichever variant count a particular component instance defines.
 */
export function resolveComponentAbTest(
  componentName: string,
  request: Request
): ComponentAbTestData {
  const cookieName = `ab-${componentName}`;
  const raw = parsePlainCookie(cookieName, request);
  if (raw !== undefined) {
    const parsed = parseFloat(raw);
    if (!isNaN(parsed) && parsed >= 0 && parsed < 1) {
      return { bucketValue: parsed, isNew: false };
    }
  }
  return {
    bucketValue: Math.random(),
    isNew: true,
  };
}

/**
 * Given a bucket value and the number of variants (not counting control),
 * return the selected index: 0 = control, 1..n = variant index.
 */
export function pickVariantIndex(bucketValue: number, variantCount: number): number {
  if (variantCount <= 0) return 0;
  const totalSlots = variantCount + 1; // control + variants
  return Math.min(Math.floor(bucketValue * totalSlots), variantCount);
}

// ---------------------------------------------------------------------------
// Geo-region detection
// ---------------------------------------------------------------------------

// Country → region mapping and header handling live in ./geo (Vercel's
// x-vercel-ip-country first; full HubSpot country list). Re-exported here so
// existing imports keep working.
export type { GeoData };

/**
 * Resolve the visitor's country and region from the platform geo headers.
 * Returns `XX` / `UNKNOWN` locally or when the header is missing. Components
 * must read it through `getCacheSafeGeo` (./geo) so cached pages stay safe.
 */
export function resolveGeo(request: Request): GeoData {
  return resolveGeoFromRequest(request);
}

/**
 * Check whether a variant with targetRegions matches the visitor's geo.
 * A variant matches if:
 *  - targetRegions is empty/undefined (global — matches everyone)
 *  - targetRegions contains the visitor's broad region (AMER, EMEA, APAC, UK)
 *  - targetRegions contains the visitor's exact country code (US, DE, etc.)
 */
export function variantMatchesGeo(
  targetRegions: string[] | undefined,
  geo: GeoData
): boolean {
  if (!targetRegions || targetRegions.length === 0) return true;
  return targetRegions.some(
    (r) => r === geo.region || r === geo.countryCode
  );
}
