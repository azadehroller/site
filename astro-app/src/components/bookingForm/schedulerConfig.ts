import { cleanStega } from '@utils/stega';
import {
  BOOKING_SCHEDULER_DEFAULTS,
  BOOKING_SCHEDULER_REGIONS,
  HUBSPOT_FORM_GUID_PATTERN,
  ISO_COUNTRY_PATTERN,
  isCalendlyBookingUrl,
  type BookingSchedulerRegion,
} from './options';
import type { BookingSchedulerConfig, BookingSchedulerSettings } from './variants';

function isRegion(value: string): value is BookingSchedulerRegion {
  return (BOOKING_SCHEDULER_REGIONS as readonly string[]).includes(value);
}

/**
 * Turns the block's Sanity settings into the config the browser script reads.
 * Runs on the server: strips stega, drops anything invalid (non-Calendly or
 * non-https links, unknown regions, bad country codes), and returns null when
 * the scheduler is off or has no usable calendar, so the block keeps HubSpot's
 * own thank-you message.
 *
 * The default region always resolves to a link: when its own entry is missing,
 * the first valid region link stands in (live falls back to AMER the same way).
 */
export function buildSchedulerConfig(
  settings: BookingSchedulerSettings | null | undefined,
  portalId: string,
): BookingSchedulerConfig | null {
  if (!settings || settings.enabled !== true || !portalId) return null;

  const regions: Partial<Record<BookingSchedulerRegion, string>> = {};
  for (const entry of settings.regions ?? []) {
    const region = cleanStega(entry?.region).toUpperCase();
    const url = cleanStega(entry?.bookingUrl);
    if (isRegion(region) && !regions[region] && isCalendlyBookingUrl(url)) {
      regions[region] = url;
    }
  }

  const countries: Record<string, string> = {};
  for (const entry of settings.countryOverrides ?? []) {
    const country = cleanStega(entry?.country).toUpperCase();
    const url = cleanStega(entry?.bookingUrl);
    if (ISO_COUNTRY_PATTERN.test(country) && !countries[country] && isCalendlyBookingUrl(url)) {
      countries[country] = url;
    }
  }

  const rawDefault = cleanStega(settings.defaultRegion).toUpperCase();
  const defaultRegion = isRegion(rawDefault) ? rawDefault : BOOKING_SCHEDULER_DEFAULTS.defaultRegion;

  const fallbackUrl = regions[defaultRegion] ?? Object.values(regions)[0];
  if (!fallbackUrl) return null;
  regions[defaultRegion] = fallbackUrl;

  const tagFormId = cleanStega(settings.bookedTagFormId);

  return {
    regions,
    countries,
    defaultRegion,
    primaryColor: BOOKING_SCHEDULER_DEFAULTS.primaryColor,
    portalId,
    bookedTagFormId: HUBSPOT_FORM_GUID_PATTERN.test(tagFormId) ? tagFormId.toLowerCase() : '',
  };
}
