/**
 * Production hostname helpers.
 *
 * Used to gate analytics, marketing tags, and form embeds (HubSpot, Facebook,
 * Clarity, PostHog, etc.) so they only fire on the real production domain.
 *
 * Staging Netlify deploys are still PROD builds (`import.meta.env.PROD === true`),
 * so a build-time flag is not enough — we need a request-time hostname check.
 *
 * Add new aliases here if production ever serves from another hostname.
 */
export const PRODUCTION_HOSTNAMES = ['www.roller.software', 'roller.software'] as const;

export const PRODUCTION_BASE = 'https://www.roller.software';

export function isProductionHost(hostname: string | null | undefined): boolean {
  if (!hostname) return false;
  return (PRODUCTION_HOSTNAMES as readonly string[]).includes(hostname.toLowerCase());
}

/**
 * /partners and the partner profile and contact pages are served by
 * PartnerPage, not by this site: a full URL to them stays a full URL, so it
 * also works on staging and previews. The directory /integrations is ours.
 */
const PARTNERPAGE_PATHS = /^\/(?:partners|partners\/partner\/.*|integrations\/.+)\/?$/;

/**
 * A CMS link to the production site (`https://www.roller.software/x?y#z`,
 * `http://roller.software/x`, `//www.roller.software/x`) becomes the site path
 * (`/x?y#z`), so it stays on the deploy that serves the page (preview,
 * staging, localhost) and on production behaves the same. Every other href
 * (other hosts, PartnerPage addresses, paths, mailto:, tel:, #hash) is returned unchanged. Render
 * only: stored data is not rewritten.
 */
export function toSiteRelativeHref(href: string): string {
  if (!/^(https?:)?\/\//i.test(href.trim())) return href;
  let url: URL;
  try {
    url = new URL(href.trim(), PRODUCTION_BASE);
  } catch {
    return href;
  }
  if (!isProductionHost(url.hostname)) return href;
  if (PARTNERPAGE_PATHS.test(url.pathname)) return href;
  // Collapse leading slashes so `//x` (typo or backslash) never becomes a
  // protocol-relative link to another host.
  const path = '/' + url.pathname.replace(/^\/+/, '');
  return `${path}${url.search}${url.hash}`;
}

/** The value when it is a path on this site ("/x"), otherwise undefined. Rejects `//host` and `/\\host`. */
export function sitePath(value: string | undefined): string | undefined {
  return value && /^\/(?![/\\])/.test(value) ? value : undefined;
}

const LOOPBACK_HOSTNAMES = ['localhost', '127.0.0.1', '[::1]', '::1'] as const;

/**
 * True only under `astro dev` on a loopback hostname (localhost, 127.0.0.1, ::1).
 *
 * `import.meta.env.DEV` is replaced with `false` in every `astro build`, so on
 * Vercel (production, staging and previews alike) this is always false and the
 * check is removed as dead code: a forged Host header cannot turn it on.
 * The hostname part keeps it off when the dev server is shared on the LAN
 * (`astro dev --host`).
 *
 * Opt-in per component. Not part of `isProductionHost`, so existing gates
 * (footer, HubspotForm, trackers) are unchanged.
 */
export function isLocalDevHost(hostname: string | null | undefined): boolean {
  if (!import.meta.env.DEV || !hostname) return false;
  return (LOOPBACK_HOSTNAMES as readonly string[]).includes(hostname.toLowerCase());
}
