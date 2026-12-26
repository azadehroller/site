/**
 * Browser side of the Booking Form scheduler: after the HubSpot form is
 * accepted, pick the visitor's calendar (schedulerRegion.ts), load Calendly's
 * widget.js, show the inline widget prefilled with the submitted name and
 * email, and tag the contact in HubSpot when a meeting is booked.
 *
 * Nothing Calendly-related loads before a submission. Personal data stays in
 * memory: it goes to Calendly (prefill) and HubSpot (tag) only, and is never
 * logged, stored or pushed to analytics.
 */
import {
  BOOKING_FORM_SUBMITTED_EVENT,
  BOOKING_SCHEDULER_DEFAULTS,
  BOOKING_SCHEDULER_MESSAGES,
  BOOKING_SCHEDULER_REGIONS,
  CALENDLY_ORIGIN,
  CALENDLY_WIDGET_SRC,
  HUBSPOT_FORM_GUID_PATTERN,
  ISO_COUNTRY_PATTERN,
  isCalendlyBookingUrl,
  type BookingSchedulerRegion,
} from './options';
import type { BookingFormSubmission, BookingSchedulerConfig } from './variants';
import {
  applyPhoneSignal,
  browserTimezone,
  linkForVisitor,
  readUrlOverride,
  regionFromLookup,
  withPrimaryColor,
  type SchedulerRegionResult,
} from './schedulerRegion';

interface CalendlyInlineOptions {
  url: string;
  parentElement: HTMLElement;
  prefill?: { name?: string; firstName?: string; lastName?: string; email?: string };
}

declare global {
  interface Window {
    Calendly?: { initInlineWidget?: (options: CalendlyInlineOptions) => void };
  }
}

const GEO_ENDPOINT = '/api/geo';
const LOG_PREFIX = '[Booking scheduler]';

/* ─── Config ─────────────────────────────────────────────────────────────── */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isRegion(value: unknown): value is BookingSchedulerRegion {
  return typeof value === 'string' && (BOOKING_SCHEDULER_REGIONS as readonly string[]).includes(value);
}

/** Reads the server-built JSON; anything unexpected disables the scheduler. */
export function parseSchedulerConfig(raw: string | undefined): BookingSchedulerConfig | null {
  if (!raw) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isRecord(data) || !isRecord(data.regions) || !isRecord(data.countries)) return null;
  if (!isRegion(data.defaultRegion) || typeof data.portalId !== 'string') return null;

  const regions: Partial<Record<BookingSchedulerRegion, string>> = {};
  for (const [key, url] of Object.entries(data.regions)) {
    if (isRegion(key) && isCalendlyBookingUrl(url)) regions[key] = url;
  }
  const countries: Record<string, string> = {};
  for (const [key, url] of Object.entries(data.countries)) {
    if (ISO_COUNTRY_PATTERN.test(key) && isCalendlyBookingUrl(url)) countries[key] = url;
  }
  if (!regions[data.defaultRegion]) return null;

  const primaryColor =
    typeof data.primaryColor === 'string' && /^[0-9a-f]{6}$/i.test(data.primaryColor)
      ? data.primaryColor
      : BOOKING_SCHEDULER_DEFAULTS.primaryColor;
  const bookedTagFormId =
    typeof data.bookedTagFormId === 'string' && HUBSPOT_FORM_GUID_PATTERN.test(data.bookedTagFormId)
      ? data.bookedTagFormId
      : '';

  return {
    regions,
    countries,
    defaultRegion: data.defaultRegion,
    primaryColor,
    portalId: data.portalId,
    bookedTagFormId,
  };
}

/* ─── Country lookup ─────────────────────────────────────────────────────── */

/**
 * Visitor country from the uncached /api/geo endpoint (Vercel's
 * x-vercel-ip-country). '' after the timeout or on any failure, so the
 * timezone guess takes over, as live does when Cloudflare is slow.
 */
async function lookupCountry(timeoutMs: number): Promise<string> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(GEO_ENDPOINT, {
      cache: 'no-store',
      credentials: 'same-origin',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) return '';
    const data: unknown = await response.json();
    return isRecord(data) && typeof data.country === 'string' ? data.country : '';
  } catch {
    return '';
  } finally {
    window.clearTimeout(timer);
  }
}

export async function detectRegion(config: BookingSchedulerConfig): Promise<SchedulerRegionResult> {
  const override = readUrlOverride(window.location.search, config);
  if (override) return override;
  const country = await lookupCountry(BOOKING_SCHEDULER_DEFAULTS.geoTimeoutMs);
  return regionFromLookup(country, browserTimezone(), config);
}

/* ─── Calendly widget.js ─────────────────────────────────────────────────── */

let calendlyPromise: Promise<void> | null = null;

function calendlyReady(): boolean {
  return typeof window.Calendly?.initInlineWidget === 'function';
}

/** Loads widget.js once per page session; a failed load can be retried. */
export function loadCalendly(): Promise<void> {
  if (calendlyReady()) return Promise.resolve();
  if (calendlyPromise) return calendlyPromise;

  calendlyPromise = new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(() => fail(new Error('timeout')), BOOKING_SCHEDULER_DEFAULTS.widgetTimeoutMs);
    const poll = window.setInterval(() => {
      if (calendlyReady()) done();
    }, 100);

    function cleanUp() {
      window.clearTimeout(timer);
      window.clearInterval(poll);
    }
    function done() {
      cleanUp();
      resolve();
    }
    function fail(error: Error) {
      cleanUp();
      calendlyPromise = null;
      reject(error);
    }

    let script = document.querySelector<HTMLScriptElement>(`script[src="${CALENDLY_WIDGET_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = CALENDLY_WIDGET_SRC;
      script.async = true;
      script.addEventListener('error', () => {
        script?.remove();
        fail(new Error('load error'));
      }, { once: true });
      document.head.appendChild(script);
    }
  });
  return calendlyPromise;
}

/* ─── "Calendly booked" tag ──────────────────────────────────────────────── */

interface CalendlyScheduledMessage {
  event: 'calendly.event_scheduled';
  payload?: { event?: { uri?: unknown }; invitee?: { uri?: unknown } };
}

function isScheduledMessage(data: unknown): data is CalendlyScheduledMessage {
  return isRecord(data) && data.event === 'calendly.event_scheduled';
}

function uri(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

/**
 * Same request as live: the HubSpot Forms submission API (no secret), form
 * `bookedTagFormId` in the block form's portal.
 */
function sendBookedTag(config: BookingSchedulerConfig, email: string, eventUri: string, inviteeUri: string) {
  const endpoint = `https://api.hsforms.com/submissions/v3/integration/submit/${encodeURIComponent(
    config.portalId,
  )}/${encodeURIComponent(config.bookedTagFormId)}`;
  void fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
    body: JSON.stringify({
      fields: [
        { name: 'email', value: email },
        { name: 'calendly_booked', value: 'true' },
        { name: 'lead_source_detail', value: 'Calendly - SDR Round Robin' },
        { name: 'calendly_event_uri', value: eventUri },
        { name: 'calendly_invitee_uri', value: inviteeUri },
      ],
      context: { pageUri: window.location.href, pageName: document.title },
    }),
  })
    .then((response) => {
      if (!response.ok) console.warn(LOG_PREFIX, 'HubSpot booked tag failed:', response.status);
    })
    .catch(() => console.warn(LOG_PREFIX, 'HubSpot booked tag request failed'));
}

/** Listens for Calendly's booking message until the block leaves the page. */
function watchForBooking(root: HTMLElement, config: BookingSchedulerConfig, email: string) {
  if (!config.bookedTagFormId || !email) return;
  const controller = new AbortController();
  const tagged = new Set<string>();

  window.addEventListener(
    'message',
    (event: MessageEvent) => {
      if (!root.isConnected) {
        controller.abort();
        return;
      }
      if (event.origin !== CALENDLY_ORIGIN || !isScheduledMessage(event.data)) return;
      const eventUri = uri(event.data.payload?.event?.uri);
      const inviteeUri = uri(event.data.payload?.invitee?.uri);
      const key = inviteeUri || eventUri || 'booked';
      if (tagged.has(key)) return;
      tagged.add(key);
      sendBookedTag(config, email, eventUri, inviteeUri);
    },
    { signal: controller.signal },
  );
  document.addEventListener('astro:before-swap', () => controller.abort(), {
    once: true,
    signal: controller.signal,
  });
}

/* ─── Show ───────────────────────────────────────────────────────────────── */

function announce(status: HTMLElement | null, message: string) {
  if (!status) return;
  // Clear first so the same text is announced again if repeated.
  status.textContent = '';
  window.setTimeout(() => {
    status.textContent = message;
  }, 50);
}

function showFallback(scheduler: HTMLElement, widget: HTMLElement, url: string) {
  widget.hidden = true;
  const fallback = document.createElement('p');
  fallback.className = 'scheduler__fallback';
  fallback.append(`${BOOKING_SCHEDULER_MESSAGES.failed} `);
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = BOOKING_SCHEDULER_MESSAGES.fallbackLink;
  fallback.append(link);
  scheduler.append(fallback);
}

async function runScheduler(
  root: HTMLElement,
  scheduler: HTMLElement,
  config: BookingSchedulerConfig,
  detail: BookingFormSubmission,
) {
  const widget = scheduler.querySelector<HTMLElement>('[data-booking-scheduler-widget]');
  const status = root.querySelector<HTMLElement>('[data-booking-scheduler-status]');
  if (!widget) return;

  // Start both at once: the region lookup (up to 1.5 s) and widget.js.
  const calendly = loadCalendly().then(
    () => true,
    () => false,
  );
  const detected = await detectRegion(config).catch(
    (): SchedulerRegionResult => ({ region: config.defaultRegion, country: '', source: 'none' }),
  );
  const result = applyPhoneSignal(detected, detail.phone);
  const base = linkForVisitor(config, result);
  if (!base || !root.isConnected) return;
  const url = withPrimaryColor(base, config.primaryColor);

  const loaded = await calendly;
  if (!root.isConnected) return;

  scheduler.hidden = false;
  if (loaded && window.Calendly?.initInlineWidget) {
    widget.replaceChildren();
    const firstName = detail.firstName;
    const lastName = detail.lastName;
    window.Calendly.initInlineWidget({
      url,
      parentElement: widget,
      prefill: {
        name: `${firstName} ${lastName}`.trim(),
        firstName,
        lastName,
        email: detail.email,
      },
    });
    watchForBooking(root, config, detail.email);
    announce(status, BOOKING_SCHEDULER_MESSAGES.ready);
  } else {
    showFallback(scheduler, widget, url);
    announce(status, BOOKING_SCHEDULER_MESSAGES.failed);
  }

  // The submit button is gone (HubSpot swapped in its thank-you message), so
  // focus would drop to <body>. Move it to the scheduler instead.
  scheduler.focus();
}

/**
 * Wires one booking block. Does nothing when the block has no scheduler
 * config (scheduler off, no valid link, or the form is not rendered here).
 */
export function initBookingScheduler(root: HTMLElement): void {
  const scheduler = root.querySelector<HTMLElement>('[data-booking-scheduler]');
  const config = parseSchedulerConfig(scheduler?.dataset.schedulerConfig);
  if (!scheduler || !config) return;

  root.addEventListener(
    BOOKING_FORM_SUBMITTED_EVENT,
    (event) => {
      const detail = (event as CustomEvent<BookingFormSubmission>).detail;
      if (!detail) return;
      void runScheduler(root, scheduler, config, detail);
    },
    { once: true },
  );
}
