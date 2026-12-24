export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type { BookingFormLayout, BookingSchedulerRegion } from './options';

/** The `hubspotForm` global the block references (resolved with `form->`). */
export interface BookingFormHubspotForm {
  _id?: string;
  name?: string;
  portalId?: string;
  formId?: string;
  region?: string;
}

/**
 * Values captured from a successful HubSpot submission. Sent as the `detail`
 * of the `booking-form:submitted` event so a scheduler step can prefill.
 *
 * Personal data (email, name, phone): listeners may use it in the page only.
 * Never forward `detail` to analytics, tag managers, dataLayer or logs.
 */
export interface BookingFormSubmission {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
}

/** One region calendar, as stored on the block in Sanity. */
export interface BookingSchedulerRegionLink {
  region?: string;
  bookingUrl?: string;
}

/** A country with its own calendar (live: France and Germany). */
export interface BookingSchedulerCountryOverride {
  country?: string;
  bookingUrl?: string;
}

/** Scheduler settings from Sanity (`bookingFormBlock.scheduler`). */
export interface BookingSchedulerSettings {
  enabled?: boolean;
  regions?: BookingSchedulerRegionLink[] | null;
  countryOverrides?: BookingSchedulerCountryOverride[] | null;
  defaultRegion?: string;
  /** HubSpot form GUID that receives the "Calendly booked" tag. */
  bookedTagFormId?: string;
}

/**
 * Cleaned, validated config the page hands to the browser script
 * (JSON in `data-scheduler-config`). Only https calendly.com links survive.
 */
export interface BookingSchedulerConfig {
  /** Region → booking URL. Always holds the default region. */
  regions: Partial<Record<BookingSchedulerRegion, string>>;
  /** ISO country (upper case) → booking URL. */
  countries: Record<string, string>;
  defaultRegion: BookingSchedulerRegion;
  primaryColor: string;
  /** Portal of the block's HubSpot form; the tag form lives in the same portal. */
  portalId: string;
  /** Empty string: no tagging. */
  bookedTagFormId: string;
}

export interface BookingFormProps {
  _type?: 'bookingFormBlock';
  _key?: string;
  /** Hero (default, page H1) or a section further down (H2, no scheduler). */
  layout?: BookingFormLayout;
  /** Section layout only: short line above the heading, never a heading. */
  eyebrow?: string;
  /** The page H1 in the hero, an H2 in a section. */
  heading?: string;
  /** Paragraphs with bold text, line breaks (Shift+Enter in Studio) and bullet lists. */
  body?: PortableTextBlock[];
  form?: BookingFormHubspotForm | null;
  /** In-page anchor on the section; invalid values fall back to `book-a-demo`. */
  anchorId?: string;
  /** Region-based Calendly step shown after a submission. Off when missing. */
  scheduler?: BookingSchedulerSettings | null;
  documentId?: string;
  documentType?: string;
}
