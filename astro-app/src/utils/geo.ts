/**
 * Visitor country → sales region, and the cache rules that keep geo-specific
 * HTML from leaking between countries.
 *
 * Country source, in order:
 *   1. `?geo=GB` query override, ONLY in `astro dev` (compiled out of builds).
 *   2. `x-vercel-ip-country`, set by Vercel's edge from the client IP before
 *      the CDN cache lookup (so the CDN can key on it via `Vary`).
 *   3. Off Vercel only: `x-country` (Netlify) and `cf-ipcountry` (Cloudflare).
 *      On Vercel these are client-controlled, and the CDN does not key on them,
 *      so trusting them could write one region's HTML into the shared entry.
 *
 * Caching: a page whose HTML depends on the region must call
 * `markResponseVariesByGeo(Astro.locals)` in its frontmatter (pages run before
 * the response headers are sent; child components do not). Middleware then
 * adds `Vary: X-Vercel-IP-Country`, which Vercel's CDN uses as part of the
 * cache key. Components read the region through `getCacheSafeGeo`, which
 * returns "unknown" unless the page opted in, so forgetting the opt-in can
 * only lose personalisation, never leak it.
 */

export const GEO_REGIONS = ['AMER', 'APAC', 'EMEA', 'UK'] as const;
export type GeoRegion = (typeof GEO_REGIONS)[number];

export type GeoData = {
  /** ISO 3166-1 alpha-2, upper case; `XX` when unknown. */
  countryCode: string;
  region: GeoRegion | 'UNKNOWN';
};

export const UNKNOWN_GEO: GeoData = { countryCode: 'XX', region: 'UNKNOWN' };

/** Request header the CDN keys geo-varied pages on (see middleware). */
export const GEO_VARY_HEADER = 'X-Vercel-IP-Country';

/**
 * Country lists copied from the HubSpot logo-set module
 * (modules/logo-set.module/module.js, `countryList`): 243 countries.
 * Countries not listed (e.g. XK) resolve to UNKNOWN and use the fallback.
 */
const REGION_COUNTRIES: Record<GeoRegion, readonly string[]> = {
  AMER: [
    'AG', 'AI', 'AR', 'AW', 'BB', 'BL', 'BM', 'BO', 'BR', 'BS', 'BZ', 'CA', 'CL', 'CO', 'CR',
    'CU', 'CW', 'DM', 'DO', 'EC', 'GD', 'GF', 'GP', 'GT', 'GY', 'HN', 'HT', 'JM', 'KN', 'KY',
    'LC', 'MF', 'MQ', 'MS', 'MX', 'NI', 'PA', 'PE', 'PM', 'PR', 'PY', 'SR', 'SV', 'SX', 'TC',
    'TT', 'US', 'UY', 'VC', 'VE', 'VG', 'VI',
  ],
  APAC: [
    'AQ', 'AS', 'AU', 'BD', 'BN', 'BT', 'CC', 'CK', 'CN', 'CX', 'FJ', 'FM', 'GU', 'HK', 'HM',
    'ID', 'IN', 'JP', 'KH', 'KI', 'KP', 'KR', 'LA', 'LK', 'MH', 'MM', 'MN', 'MO', 'MP', 'MV',
    'MY', 'NC', 'NF', 'NP', 'NR', 'NU', 'NZ', 'PF', 'PG', 'PH', 'PK', 'PN', 'PW', 'SB', 'SG',
    'TH', 'TK', 'TL', 'TO', 'TV', 'TW', 'VN', 'VU', 'WF', 'WS',
  ],
  EMEA: [
    'AD', 'AE', 'AF', 'AL', 'AM', 'AO', 'AT', 'AZ', 'BA', 'BE', 'BF', 'BG', 'BH', 'BI', 'BJ',
    'BW', 'BY', 'CD', 'CF', 'CG', 'CH', 'CI', 'CM', 'CY', 'CZ', 'DE', 'DJ', 'DK', 'DZ', 'EE',
    'EG', 'EH', 'ER', 'ES', 'ET', 'FI', 'FK', 'FO', 'FR', 'GA', 'GE', 'GG', 'GH', 'GI', 'GL',
    'GM', 'GN', 'GQ', 'GR', 'GS', 'GW', 'HR', 'HU', 'IE', 'IL', 'IM', 'IQ', 'IR', 'IS', 'IT',
    'JE', 'JO', 'KE', 'KG', 'KM', 'KW', 'KZ', 'LB', 'LI', 'LR', 'LS', 'LT', 'LU', 'LV', 'LY',
    'MA', 'MC', 'MD', 'ME', 'MG', 'MK', 'ML', 'MR', 'MT', 'MU', 'MW', 'MZ', 'NA', 'NE', 'NG',
    'NL', 'NO', 'OM', 'PL', 'PS', 'PT', 'QA', 'RE', 'RO', 'RS', 'RU', 'RW', 'SA', 'SC', 'SD',
    'SE', 'SH', 'SI', 'SJ', 'SK', 'SL', 'SM', 'SN', 'SO', 'SS', 'ST', 'SY', 'SZ', 'TD', 'TF',
    'TG', 'TJ', 'TM', 'TN', 'TR', 'TZ', 'UA', 'UG', 'UZ', 'VA', 'YE', 'YT', 'ZA', 'ZM', 'ZW',
  ],
  UK: ['GB'],
};

const COUNTRY_TO_REGION: ReadonlyMap<string, GeoRegion> = new Map(
  GEO_REGIONS.flatMap((region) =>
    REGION_COUNTRIES[region].map((code) => [code, region] as [string, GeoRegion]),
  ),
);

export function countryToRegion(countryCode: string | null | undefined): GeoRegion | undefined {
  return countryCode ? COUNTRY_TO_REGION.get(countryCode.toUpperCase()) : undefined;
}

/** Two ASCII letters; rejects Cloudflare's `XX`/`T1` style placeholders implicitly via the map. */
function normaliseCountry(raw: string | null | undefined): string | undefined {
  const code = raw?.trim().toUpperCase();
  return code && /^[A-Z]{2}$/.test(code) ? code : undefined;
}

function isVercelRuntime(): boolean {
  return typeof process !== 'undefined' && Boolean(process.env?.VERCEL);
}

function readCountry(request: Request): string | undefined {
  if (import.meta.env.DEV) {
    const override = normaliseCountry(new URL(request.url).searchParams.get('geo'));
    if (override) return override;
  }
  const vercel = normaliseCountry(request.headers.get('x-vercel-ip-country'));
  if (vercel || isVercelRuntime()) return vercel;
  return (
    normaliseCountry(request.headers.get('x-country')) ||
    normaliseCountry(request.headers.get('cf-ipcountry'))
  );
}

export function resolveGeoFromRequest(request: Request): GeoData {
  const countryCode = readCountry(request);
  if (!countryCode) return UNKNOWN_GEO;
  return { countryCode, region: countryToRegion(countryCode) ?? 'UNKNOWN' };
}

/** Call from a PAGE's frontmatter when it renders region-specific HTML. */
export function markResponseVariesByGeo(locals: App.Locals): void {
  locals.geoVary = true;
}

/**
 * The visitor's geo, but only when the response is keyed on country.
 * Otherwise UNKNOWN, so a cached page can never carry one visitor's region.
 */
export function getCacheSafeGeo(locals: App.Locals): GeoData {
  return locals.geoVary && locals.geo ? locals.geo : UNKNOWN_GEO;
}
