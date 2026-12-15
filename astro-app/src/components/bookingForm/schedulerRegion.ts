/**
 * Picks the Calendly link for a visitor. Pure functions, copied rule for rule
 * from the live roller.software/get-started script (December 2026):
 *
 *   1. `?region=AMER|APAC|EMEA` or `?cc=<ISO>` override.
 *   2. Visitor country (live: Cloudflare /cdn-cgi/trace; here: /api/geo).
 *   3. Browser timezone guess.
 *   4. Default region (AMER).
 *
 * Then: a Dubai device timezone forces EMEA (not for URL overrides), and a
 * `+971` phone number forces EMEA (always). A country with its own link
 * (France, Germany) gets that link; everyone else gets their region's link.
 *
 * Country → region reuses `utils/geo.ts`. Its table and the live script's
 * table hold the same 243 countries with the same regions once the UK is
 * folded into EMEA (diffed 2026-12-15), so no scheduler-only exceptions.
 */
import { countryToRegion } from '@utils/geo';
import {
  BOOKING_SCHEDULER_REGIONS,
  ISO_COUNTRY_PATTERN,
  type BookingSchedulerRegion,
} from './options';
import type { BookingSchedulerConfig } from './variants';

export type SchedulerSource =
  | 'region override'
  | 'cc override'
  | 'ip'
  | 'timezone'
  | 'none'
  | 'timezone Asia/Dubai'
  | 'phone';

export interface SchedulerRegionResult {
  region: BookingSchedulerRegion;
  /** ISO code, upper case; empty when unknown. */
  country: string;
  source: SchedulerSource;
}

function isRegion(value: string): value is BookingSchedulerRegion {
  return (BOOKING_SCHEDULER_REGIONS as readonly string[]).includes(value);
}

/** Upper-case ISO code, with `UK` (used by some geo sources) mapped to `GB`. */
export function normaliseCountry(raw: string | null | undefined): string {
  const code = (raw ?? '').trim().toUpperCase();
  if (!ISO_COUNTRY_PATTERN.test(code)) return '';
  return code === 'UK' ? 'GB' : code;
}

/** Live `regionForCountry`: the UK uses EMEA; unknown countries use the default. */
export function regionForCountry(
  country: string,
  defaultRegion: BookingSchedulerRegion,
): BookingSchedulerRegion {
  const region = countryToRegion(normaliseCountry(country));
  if (!region) return defaultRegion;
  return region === 'UK' ? 'EMEA' : region;
}

/**
 * `?region=` then `?cc=`. A region value must be AMER, APAC or EMEA, or a
 * country that has its own link (FR, DE). Invalid values are ignored, as live.
 */
export function readUrlOverride(
  search: string,
  config: BookingSchedulerConfig,
): SchedulerRegionResult | null {
  const params = new URLSearchParams(search);

  const region = (params.get('region') ?? '').trim().toUpperCase();
  if (isRegion(region)) {
    return { region, country: '', source: 'region override' };
  }
  if (region && config.countries[region]) {
    return {
      region: regionForCountry(region, config.defaultRegion),
      country: region,
      source: 'region override',
    };
  }

  const cc = normaliseCountry(params.get('cc'));
  if (cc) {
    return { region: regionForCountry(cc, config.defaultRegion), country: cc, source: 'cc override' };
  }
  return null;
}

/** Asia/ zones whose countries are EMEA (live `EMEA_ASIA_ZONES`). */
const EMEA_ASIA_ZONES: ReadonlySet<string> = new Set([
  'Asia/Aden', 'Asia/Amman', 'Asia/Baghdad', 'Asia/Bahrain', 'Asia/Beirut', 'Asia/Damascus',
  'Asia/Dubai', 'Asia/Famagusta', 'Asia/Gaza', 'Asia/Hebron', 'Asia/Istanbul', 'Asia/Jerusalem',
  'Asia/Kuwait', 'Asia/Muscat', 'Asia/Nicosia', 'Asia/Qatar', 'Asia/Riyadh', 'Asia/Tehran',
  'Asia/Tel_Aviv', 'Asia/Almaty', 'Asia/Aqtau', 'Asia/Aqtobe', 'Asia/Ashgabat', 'Asia/Atyrau',
  'Asia/Baku', 'Asia/Bishkek', 'Asia/Dushanbe', 'Asia/Oral', 'Asia/Qostanay', 'Asia/Qyzylorda',
  'Asia/Samarkand', 'Asia/Tashkent', 'Asia/Tbilisi', 'Asia/Yerevan', 'Asia/Anadyr',
  'Asia/Barnaul', 'Asia/Chita', 'Asia/Irkutsk', 'Asia/Kamchatka', 'Asia/Khandyga',
  'Asia/Krasnoyarsk', 'Asia/Magadan', 'Asia/Novokuznetsk', 'Asia/Novosibirsk', 'Asia/Omsk',
  'Asia/Sakhalin', 'Asia/Srednekolymsk', 'Asia/Tomsk', 'Asia/Ust-Nera', 'Asia/Vladivostok',
  'Asia/Yakutsk', 'Asia/Yekaterinburg',
]);

export function browserTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
}

/** Live `countryFromTimezone`: a proxy country per zone family, '' when unsure. */
export function countryFromTimezone(tz: string): string {
  if (tz.startsWith('Australia/')) return 'AU';
  if (tz === 'Europe/London' || tz === 'Europe/Belfast') return 'GB';
  if (tz === 'Europe/Paris' || tz === 'Europe/Monaco') return 'FR';
  if (tz === 'Europe/Berlin' || tz === 'Europe/Busingen') return 'DE';
  if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return 'IN';
  if (tz.startsWith('Europe/')) return 'NL'; // EMEA proxy, not France or Germany
  if (EMEA_ASIA_ZONES.has(tz)) return 'AE'; // Middle East and other EMEA Asia zones
  if (tz.startsWith('Asia/')) return 'SG'; // remaining Asia zones are APAC
  if (tz.startsWith('Africa/')) return 'EG'; // Africa is EMEA
  if (tz.startsWith('Pacific/Auckland')) return 'NZ';
  return '';
}

/**
 * Steps 2 to 4 plus the Dubai guard, once the country lookup has answered
 * (or timed out: pass '').
 */
export function regionFromLookup(
  ipCountry: string,
  tz: string,
  config: BookingSchedulerConfig,
): SchedulerRegionResult {
  let country = normaliseCountry(ipCountry);
  let source: SchedulerSource = 'ip';
  if (!country) {
    country = countryFromTimezone(tz);
    source = country ? 'timezone' : 'none';
  }
  let region = regionForCountry(country, config.defaultRegion);

  // IP geolocation can place a UAE visitor outside EMEA (VPN, roaming).
  // A Dubai device clock means EMEA, whatever the IP says.
  if (region !== 'EMEA' && tz === 'Asia/Dubai') {
    country = 'AE';
    region = 'EMEA';
    source = 'timezone Asia/Dubai';
  }
  return { region, country, source };
}

/** Live `emeaCountryFromPhone`: `+971` (or `00971`) means the UAE. */
export function isUaePhone(phone: string): boolean {
  let p = phone.replace(/[\s\-().]/g, '');
  if (p.startsWith('00')) p = `+${p.slice(2)}`;
  return p.startsWith('+971');
}

/** Live `applyPhoneSignal`: runs on every result, URL overrides included. */
export function applyPhoneSignal(
  result: SchedulerRegionResult,
  phone: string,
): SchedulerRegionResult {
  if (isUaePhone(phone) && result.region !== 'EMEA') {
    return { region: 'EMEA', country: 'AE', source: 'phone' };
  }
  return result;
}

/**
 * Live `linkForVisitor`: the country's own link (France, Germany), else the
 * region's link, else the default region's link (always present in config).
 */
export function linkForVisitor(
  config: BookingSchedulerConfig,
  result: SchedulerRegionResult,
): string {
  const countryUrl = result.country ? config.countries[result.country] : undefined;
  return countryUrl || config.regions[result.region] || config.regions[config.defaultRegion] || '';
}

/** Adds Calendly's `primary_color` (live appends it the same way). */
export function withPrimaryColor(url: string, color: string): string {
  return `${url}${url.includes('?') ? '&' : '?'}primary_color=${encodeURIComponent(color)}`;
}
