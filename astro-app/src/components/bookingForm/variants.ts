export * from './options';

import type { PortableTextBlock } from '@portabletext/types';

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

export interface BookingFormProps {
  _type?: 'bookingFormBlock';
  _key?: string;
  /** Always rendered as the page H1. */
  heading?: string;
  /** Paragraphs with bold text and line breaks (Shift+Enter in Studio). */
  body?: PortableTextBlock[];
  form?: BookingFormHubspotForm | null;
  /** In-page anchor on the section; invalid values fall back to `book-a-demo`. */
  anchorId?: string;
  documentId?: string;
  documentType?: string;
}
