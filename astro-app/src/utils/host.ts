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
