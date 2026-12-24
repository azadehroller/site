/**
 * A block link as stored in Sanity (`blockLinkField` in the Studio): a label
 * and a href. Resolved to a safe, site-relative href, or null when either is
 * missing or unsafe.
 */
import { cleanStega } from '@utils/stega';
import { safeHref } from '@utils/safeHref';
import { toSiteRelativeHref } from '@utils/host';

export interface BlockLink {
  label?: string;
  /** #anchor, site path, full URL, mailto: or tel:. */
  href?: string;
  openInNewTab?: boolean;
}

export interface ResolvedBlockLink {
  label: string;
  href: string;
  openInNewTab: boolean;
}

export function resolveBlockLink(link: BlockLink | null | undefined): ResolvedBlockLink | null {
  const href = safeHref(toSiteRelativeHref(cleanStega(link?.href)));
  if (!href || !cleanStega(link?.label).trim()) return null;
  return { label: link?.label ?? '', href, openInNewTab: link?.openInNewTab === true };
}

/** Section ids that links on the page can jump to. */
export const ANCHOR_ID_PATTERN = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;

export function resolveAnchorId(raw: string | null | undefined): string | undefined {
  const id = cleanStega(raw);
  return ANCHOR_ID_PATTERN.test(id) ? id : undefined;
}
