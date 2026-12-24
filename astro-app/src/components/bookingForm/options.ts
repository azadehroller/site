/**
 * Single source of truth for Booking Form Block options.
 *
 * Read by the Astro component and the Sanity schema. White section, navy copy
 * on the left, HubSpot form on the right, in one of two fixed looks (hero or
 * section), so editors get no styling fields.
 */
import { toSanityList } from '../standaloneTwoColumn/options';

export { toSanityList };

/**
 * Hero (default): live roller.software/get-started, a display-size H1 and the
 * optional scheduler. Section: live /solutions pages "Ready to get started?",
 * an optional eyebrow and an H2 (48px), centred on the form, no scheduler.
 */
export const BOOKING_FORM_LAYOUTS = [
  { title: 'Hero (page H1, first on the page)', value: 'hero' },
  { title: 'Section (H2, further down a page)', value: 'section' },
] as const;

export type BookingFormLayout = (typeof BOOKING_FORM_LAYOUTS)[number]['value'];

/** Editor limits, shared by schema validation and the component. */
export const BOOKING_FORM_LIMITS = {
  eyebrowMax: 60,
  headingMax: 80,
  anchorIdMax: 40,
} as const;

export const BOOKING_FORM_DEFAULTS = {
  layout: 'hero',
  /** In-page anchor other blocks link to (e.g. the closing CTA's `#book-a-demo`). */
  anchorId: 'book-a-demo',
} as const;

/** Lowercase letters, digits and single hyphens; starts with a letter. */
export const BOOKING_FORM_ANCHOR_PATTERN = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;

/** Event the block dispatches (bubbling) after HubSpot confirms a submission. */
export const BOOKING_FORM_SUBMITTED_EVENT = 'booking-form:submitted';

/* ─── Scheduler (region-based Calendly step after a submission) ─────────────
   Behaviour copied from the live roller.software/get-started inline script
   (HubSpot module `region-based-calenldy`, December 2026). */

/** Sales regions with their own calendar. Live folds the UK into EMEA. */
export const BOOKING_SCHEDULER_REGIONS = ['AMER', 'APAC', 'EMEA'] as const;
export type BookingSchedulerRegion = (typeof BOOKING_SCHEDULER_REGIONS)[number];

export const BOOKING_SCHEDULER_REGION_OPTIONS: ReadonlyArray<{
  title: string;
  value: BookingSchedulerRegion;
}> = [
  { title: 'Americas (AMER)', value: 'AMER' },
  { title: 'Asia Pacific (APAC)', value: 'APAC' },
  { title: 'Europe, Middle East, Africa and UK (EMEA)', value: 'EMEA' },
];

export const BOOKING_SCHEDULER_DEFAULTS = {
  /** Live `DEFAULT_REGION`: countries missing from the table and failed lookups. */
  defaultRegion: 'AMER' as BookingSchedulerRegion,
  /** Live `PRIMARY_COLOR`, sent to Calendly as `primary_color` (hex, no #). */
  primaryColor: '0960f6',
  /** Live waits 1.5 s for the country lookup before falling back to the timezone. */
  geoTimeoutMs: 1500,
  /** Give up on Calendly's widget.js after this and show a plain link instead. */
  widgetTimeoutMs: 10000,
} as const;

export const BOOKING_SCHEDULER_LIMITS = {
  /** One entry per region. */
  regionsMax: BOOKING_SCHEDULER_REGIONS.length,
  countryOverridesMax: 20,
} as const;

/**
 * Screen-reader and fallback text. Not on live (live has no announcement or
 * error state); block text is not localised, like the rest of the block.
 */
export const BOOKING_SCHEDULER_MESSAGES = {
  /** `aria-label` of the scheduler region. */
  regionLabel: 'Book your demo',
  /** Announced when the calendar is ready (focus moves to it). */
  ready: 'Thanks for submitting the form. Choose a date and time for your demo in the booking calendar.',
  /** Announced, and shown, when Calendly cannot load. */
  failed: 'The booking calendar could not load.',
  /** Link text of the fallback (opens Calendly in a new tab). */
  fallbackLink: 'Book a time for your demo on Calendly (opens in a new tab)',
} as const;

/** Calendly's embed script (live loads the same file). */
export const CALENDLY_WIDGET_SRC = 'https://assets.calendly.com/assets/external/widget.js';

/** Origin of Calendly's postMessage events (`calendly.event_scheduled`). */
export const CALENDLY_ORIGIN = 'https://calendly.com';

/** HubSpot form GUID, e.g. 48a28f64-ceaf-4249-90c7-fbfd7a10aec3. */
export const HUBSPOT_FORM_GUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** ISO 3166-1 alpha-2, upper case. */
export const ISO_COUNTRY_PATTERN = /^[A-Z]{2}$/;

/**
 * Countries an editor can give their own calendar. The same 243 codes as the
 * live script's country table and `utils/geo.ts` (region data stays in geo.ts).
 */
export const BOOKING_SCHEDULER_COUNTRY_CODES: readonly string[] = (
  'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BR BS ' +
  'BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CW CX CY CZ DE DJ DK DM DO DZ EC EE ' +
  'EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY ' +
  'HK HM HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ ' +
  'LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV ' +
  'MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW ' +
  'PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD ' +
  'TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS YE YT ' +
  'ZA ZM ZW'
).split(' ');

/**
 * True for an https link on calendly.com (the only host the inline widget
 * embeds). Used by the schema and again before the page renders the config.
 */
export function isCalendlyBookingUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value.trim() === '') return false;
  try {
    const url = new URL(value.trim());
    return (
      url.protocol === 'https:' &&
      (url.hostname === 'calendly.com' || url.hostname === 'www.calendly.com') &&
      url.pathname.length > 1 &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

/** Unset or unknown: the hero. */
export function resolveBookingFormLayout(raw: string | undefined): BookingFormLayout {
  return BOOKING_FORM_LAYOUTS.some((option) => option.value === raw)
    ? (raw as BookingFormLayout)
    : BOOKING_FORM_DEFAULTS.layout;
}

/** Valid anchor from Studio input, or the default. */
export function resolveBookingFormAnchorId(raw: string | undefined): string {
  return raw && raw.length <= BOOKING_FORM_LIMITS.anchorIdMax && BOOKING_FORM_ANCHOR_PATTERN.test(raw)
    ? raw
    : BOOKING_FORM_DEFAULTS.anchorId;
}
