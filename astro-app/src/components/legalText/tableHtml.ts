/**
 * Turns the table HTML stored in Sanity into HTML that is safe to print.
 *
 * Nothing from the input is passed through as is. The output is rebuilt from
 * an allowlist: known tags are written again with only the attributes below,
 * and all other markup is dropped or shown as plain text. Tags are also
 * balanced, so a broken table cannot swallow the rest of the page.
 *
 *   td, th   colspan, rowspan (1 to 100), align="center"
 *   th       scope (col, row)
 *   a        href (http, https, mailto, tel or a site path), target="_blank"
 */
import { safeHref } from '@utils/safeHref';

const ALLOWED = new Set([
  'table', 'thead', 'tbody', 'tr', 'th', 'td', 'p', 'ul', 'ol', 'li', 'strong', 'em', 'u', 'mark', 'a', 'br',
]);
/** Dropped together with everything inside them. */
const DROP_WITH_CONTENT = /<(script|style|iframe|object|template|noscript|svg|math)\b[\s\S]*?(?:<\/\1\s*>|$)/gi;
const TOKEN = /<!--[\s\S]*?(?:-->|$)|<(\/?)([a-z][a-z0-9]*)((?:\s+[^\s"'<>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'<>`]+))?)*)\s*\/?>/gi;
const ATTRIBUTE = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>`]+)))?/g;

const escapeText = (text: string) =>
  text
    // Keep entities that are already written as such (&amp; &nbsp; &#8217;).
    .replace(/&(?!(?:[a-z][a-z0-9]*|#\d+|#x[0-9a-f]+);)/gi, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const decode = (value: string) =>
  value
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex) => safeCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);?/g, (_, dec) => safeCodePoint(Number(dec)))
    .replace(/&quot;/gi, '"')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&');

const safeCodePoint = (code: number) => (code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '');

const escapeAttribute = (value: string) => escapeText(value.replace(/&/g, '&amp;')).replace(/"/g, '&quot;');

function attributesFor(tag: string, source: string): string {
  const given = new Map<string, string>();
  for (const [, name, double, single, bare] of source.matchAll(ATTRIBUTE)) {
    given.set(name.toLowerCase(), decode(double ?? single ?? bare ?? '').trim());
  }
  let out = '';
  if (tag === 'td' || tag === 'th') {
    for (const name of ['colspan', 'rowspan']) {
      const value = given.get(name) ?? '';
      if (/^[1-9]\d?$|^100$/.test(value) && value !== '1') out += ` ${name}="${value}"`;
    }
    if (given.get('align') === 'center') out += ' class="is-center"';
    const scope = given.get('scope');
    if (tag === 'th' && (scope === 'col' || scope === 'row')) out += ` scope="${scope}"`;
  }
  if (tag === 'a') {
    const href = safeHref(given.get('href'));
    if (href) out += ` href="${escapeAttribute(href)}"`;
    if (href && given.get('target') === '_blank') out += ' target="_blank" rel="noopener noreferrer"';
  }
  return out;
}

export function safeTableHtml(input: string | null | undefined): string {
  const source = (input ?? '').replace(DROP_WITH_CONTENT, '');
  const open: string[] = [];
  let out = '';
  let last = 0;

  for (const match of source.matchAll(TOKEN)) {
    out += escapeText(source.slice(last, match.index));
    last = match.index + match[0].length;
    const tag = match[2]?.toLowerCase();
    if (!tag || !ALLOWED.has(tag)) continue;

    if (tag === 'br') {
      out += '<br>';
    } else if (!match[1]) {
      open.push(tag);
      out += `<${tag}${attributesFor(tag, match[3])}>`;
    } else if (open.includes(tag)) {
      let closed: string | undefined;
      do {
        closed = open.pop();
        out += `</${closed}>`;
      } while (closed !== tag);
    }
  }
  out += escapeText(source.slice(last));
  while (open.length > 0) out += `</${open.pop()}>`;
  return out;
}
