/**
 * Link scheme allowlist for hrefs that come from the CMS.
 *
 * A URL string can carry script (`javascript:`, `data:`, `vbscript:` ...).
 * Only these schemes may become a clickable link:
 *   - http:, https:  (absolute, protocol-relative `//host`, relative paths,
 *                     `?query` and `#hash` all resolve to the base's https:)
 *   - mailto:, tel:
 * The check runs on the browser-normalised URL, so tricks like leading
 * spaces or tabs inside the scheme ("java\tscript:") are caught too.
 */
export const SAFE_LINK_PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:'] as const;
export const WEB_LINK_PROTOCOLS = ['http:', 'https:'] as const;

const BASE = 'https://www.roller.software';

/**
 * Returns the href unchanged when its scheme is allowed, otherwise undefined
 * (unparseable, empty, or a disallowed scheme).
 */
export function safeHref(
  href: string | null | undefined,
  protocols: readonly string[] = SAFE_LINK_PROTOCOLS,
): string | undefined {
  if (!href) return undefined;
  try {
    return protocols.includes(new URL(href, BASE).protocol) ? href : undefined;
  } catch {
    return undefined;
  }
}
