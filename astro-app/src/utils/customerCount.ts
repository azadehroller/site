/**
 * Global customer count.
 *
 * Editors type `{customerCount}` in any text field. The number itself is stored
 * once, in Sanity: Globals > Global Stats > Customer count. `loadQuery` swaps it
 * in for every query, so blocks never handle the placeholder themselves.
 *
 * Pure functions with no imports: the Studio uses this file too
 * (studio/src/lib/customerCountCheck.ts).
 */

export const CUSTOMER_COUNT_PLACEHOLDER = '{customerCount}';

/**
 * Shown only when Global Stats has no published count or it cannot be read, so
 * a visitor never sees the placeholder. It is a floor ("more than"), so it stays
 * true as the count grows. The real number lives in Sanity, not here.
 */
export const CUSTOMER_COUNT_FALLBACK = '3,800+';

const NAME = 'customercount';
/** Misspellings this close are still swapped on the site (the Studio warns). */
const MAX_TYPOS = 2;

/** Any short run in single or double braces: `{customerCount}`, `{{ customer_count }}`. */
// `${...}` is left alone: it is JavaScript in a raw HTML field, not the placeholder.
const BRACED = /(?<!\$)\{{1,2}([^{}]{1,40})\}{1,2}/g;

/** Preview strings end with invisible stega characters that carry the click-to-edit data. */
const STEGA_TAIL = /[\u200B-\u200D\u2060-\u2064\uFEFF]+$/;

/** Other names an editor might guess: {customerNumber}, {venue_count}. */
const GUESSED_NAME = /^(?:(?:customers?|venues?)(?:count|number|num|total)?|numberofcustomers|totalcustomers)$/;

/** Fields that hold an address, not copy. Never changed. */
const ADDRESS_KEYS = new Set(['slug', 'current', 'url', 'href', 'src']);
const ADDRESS_VALUE = /^(?:https?:\/\/|\/|mailto:|tel:)\S*$/i;

type Json = Record<string, unknown>;

const isObject = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function editDistance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const swap = (row[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1);
      next[j] = Math.min((row[j] ?? 0) + 1, (next[j - 1] ?? 0) + 1, swap);
    }
    row = next;
  }
  return row[b.length] ?? 0;
}

const lettersOf = (text: string) => text.toLowerCase().replace(/[^a-z]/g, '');

function isCustomerCountName(text: string): boolean {
  const letters = lettersOf(text);
  return Math.abs(letters.length - NAME.length) <= MAX_TYPOS && editDistance(letters, NAME) <= MAX_TYPOS;
}

function splitStega(text: string): [visible: string, tail: string] {
  const tail = STEGA_TAIL.exec(text)?.[0] ?? '';
  return [text.slice(0, text.length - tail.length), tail];
}

export function isAddress(key: string | undefined, text: string): boolean {
  return (key !== undefined && ADDRESS_KEYS.has(key)) || ADDRESS_VALUE.test(splitStega(text)[0]);
}

/** The number itself, without preview characters (it borrows the field's own click-to-edit data). */
export function cleanCount(count: string | null | undefined): string {
  return splitStega(count ?? '')[0].trim();
}

function replaceInText(text: string, count: string): string {
  if (!text.includes('{')) return text;
  return text.replace(BRACED, (match, name: string) => (isCustomerCountName(name) ? count : match));
}

/**
 * Portable Text: formatting part of the placeholder splits it over several
 * spans, so match on the joined text. The number goes in the span where the
 * placeholder starts, and each span keeps its own stega tail.
 */
function replaceInSpans(children: unknown[], count: string): unknown[] {
  const spans = children.map((child) => {
    const [visible, tail] = splitStega(isObject(child) && typeof child.text === 'string' ? child.text : '');
    return { child, visible, tail };
  });
  const joined = spans.map((span) => span.visible).join('');
  const matches = [...joined.matchAll(BRACED)].filter((match) => isCustomerCountName(match[1] ?? ''));
  if (matches.length === 0) return children;

  let offset = 0;
  return spans.map(({ child, visible, tail }) => {
    const start = offset;
    const end = start + visible.length;
    offset = end;
    if (!isObject(child) || !visible) return child;

    let text = '';
    let cursor = start;
    for (const match of matches) {
      const from = match.index;
      const to = from + match[0].length;
      if (to <= start || from >= end) continue;
      text += joined.slice(cursor, Math.max(cursor, from));
      if (from >= start) text += count;
      cursor = Math.min(end, to);
    }
    text += joined.slice(cursor, end);
    return text === visible ? child : { ...child, text: text + tail };
  });
}

/**
 * Swap the placeholder in every text value of a query result. Never changes the
 * input (it may be cached); returns the same reference when nothing matched.
 * System fields (`_id`, `_key`, ...), slugs and URLs are left alone.
 */
export function replaceCustomerCount<T>(data: T, count: string): T {
  return walk(data, count) as T;
}

function walk(value: unknown, count: string, key?: string): unknown {
  if (typeof value === 'string') return isAddress(key, value) ? value : replaceInText(value, count);

  if (Array.isArray(value)) {
    const source = key === 'children' ? replaceInSpans(value, count) : value;
    let changed = source !== value;
    const next = source.map((item) => {
      const result = walk(item, count);
      if (result !== item) changed = true;
      return result;
    });
    return changed ? next : value;
  }

  if (isObject(value)) {
    let next: Json | undefined;
    for (const [name, item] of Object.entries(value)) {
      if (name.startsWith('_')) continue;
      const result = walk(item, count, name);
      if (result !== item) (next ??= { ...value })[name] = result;
    }
    return next ?? value;
  }

  return value;
}

/** Studio only: the first thing in `text` that looks like a mistyped placeholder. */
export function findMistypedPlaceholder(text: string): string | undefined {
  const rest = text.replace(/(?<!\{)\{customerCount\}(?!\})/g, ' ');
  for (const match of rest.matchAll(/[{[]{1,2}([^{}[\]]{1,40})[}\]]{1,2}/g)) {
    const name = match[1] ?? '';
    if (isCustomerCountName(name) || GUESSED_NAME.test(lettersOf(name))) return match[0];
  }
  // A brace is missing, or both are.
  return /\{\s*customer[\s_-]*count\w*|customer[\s_-]*count\s*\}|\bcustomer_count\b|\bcustomerCount\b/i.exec(rest)?.[0];
}
