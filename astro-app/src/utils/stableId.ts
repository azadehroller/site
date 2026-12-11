/**
 * Deterministic DOM id built from content, for aria wiring (aria-labelledby,
 * aria-controls) when no Sanity `_key` is available.
 *
 * Unlike Math.random(), the same input gives the same id on every render, so
 * cached HTML, preview and production markup stay identical and ids never
 * change between requests. 32-bit FNV-1a, base 36.
 */
export function stableId(prefix: string, ...parts: Array<string | number | null | undefined>): string {
  const input = parts.map((part) => (part == null ? '' : String(part))).join('\u0000');
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return `${prefix}-${(hash >>> 0).toString(36)}`;
}
