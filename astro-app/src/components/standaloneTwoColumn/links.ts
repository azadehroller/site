/**
 * Button link resolution shared by the Standalone Two Column and Standalone
 * One Column blocks. Both use the same button object in Sanity (`link` with
 * urlType, href, contentReference, openInNewTab, noFollow).
 */
import { cleanStega } from '@utils/stega';
import { toSiteRelativeHref } from '@utils/host';
import { postPath } from '@utils/postPath';
import type { StandaloneTwoColumnButton, StandaloneTwoColumnContentReference } from './variants';

/** Site path for a referenced document (singletons first, then by type and slug). */
export function resolveStandaloneContentRef(ref: StandaloneTwoColumnContentReference | undefined): string {
  if (!ref?._type) return '#';
  const singletons: Record<string, string> = {
    homepage: '/',
    getStartedPage: '/get-started',
    industriesLandingPage: '/industries',
    featuresLandingPage: '/features',
    productLandingPage: '/product-launch',
    blogLandingPage: '/blog',
    pricingPage: '/pricing',
    partnersLandingPage: '/partners',
    competitorsLandingPage: '/competitors',
  };
  if (singletons[ref._type]) return singletons[ref._type];
  const slug = ref.slug?.current;
  if (!slug) return '#';
  if (ref._type === 'post') return postPath(cleanStega(slug));
  const typeMap: Record<string, string> = {
    page: '',
    feature: '/features',
    productPage: '/product-launch',
    industry: '/industries',
    solution: '/solutions',
    partner: '/partners',
    competitor: '/competitor',
    eventPage: '',
    rawHtmlPage: '',
  };
  // The partner program page lives at the site root.
  if (ref._type === 'partner' && slug === 'partner-program') return '/partner-program';
  const base = typeMap[ref._type] ?? '';
  return base ? `${base}/${slug}` : `/${slug}`;
}

/**
 * href for a block button (or the two-column image button). Invalid URLs
 * become '#'. Links to roller.software are served as site paths, so they stay
 * on previews and staging (toSiteRelativeHref).
 */
export function standaloneButtonHref(btn: { link?: StandaloneTwoColumnButton['link'] }): string {
  const urlType = cleanStega(btn.link?.urlType) || 'EXTERNAL';
  if (urlType === 'CONTENT') return resolveStandaloneContentRef(btn.link?.contentReference);
  let href = toSiteRelativeHref(cleanStega(btn.link?.href) || '#');
  if (urlType === 'EMAIL_ADDRESS' && href && !href.startsWith('mailto:')) {
    href = `mailto:${href}`;
  }
  try {
    new URL(href, 'https://example.com');
  } catch {
    href = '#';
  }
  return href;
}
