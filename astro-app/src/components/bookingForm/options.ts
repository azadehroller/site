/**
 * Single source of truth for Booking Form Block options.
 *
 * Read by the Astro component and the Sanity schema. The block has one look
 * (live roller.software/get-started hero: white section, navy copy on the
 * left, HubSpot form on the right), so editors get content fields only.
 */

/** Editor limits, shared by schema validation and the component. */
export const BOOKING_FORM_LIMITS = {
  headingMax: 80,
  anchorIdMax: 40,
} as const;

export const BOOKING_FORM_DEFAULTS = {
  /** In-page anchor other blocks link to (e.g. the closing CTA's `#book-a-demo`). */
  anchorId: 'book-a-demo',
} as const;

/** Lowercase letters, digits and single hyphens; starts with a letter. */
export const BOOKING_FORM_ANCHOR_PATTERN = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;

/** Event the block dispatches (bubbling) after HubSpot confirms a submission. */
export const BOOKING_FORM_SUBMITTED_EVENT = 'booking-form:submitted';

/** Valid anchor from Studio input, or the default. */
export function resolveBookingFormAnchorId(raw: string | undefined): string {
  return raw && raw.length <= BOOKING_FORM_LIMITS.anchorIdMax && BOOKING_FORM_ANCHOR_PATTERN.test(raw)
    ? raw
    : BOOKING_FORM_DEFAULTS.anchorId;
}
