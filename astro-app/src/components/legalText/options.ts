/**
 * Single source of truth for the Legal Text options.
 *
 * Read by the Astro component and the Sanity schema.
 *
 * The body of the live legal pages (/master-terms, /dpa, /privacy-policy ...).
 * Clause numbers are typed into the text on live, so those lists use the
 * "Clause" kind, which shows no marker of its own. Only /dpa letters its
 * clauses automatically: "Letters" and "Roman numerals".
 */

/** Heading 2 is the part title (30px); the small one is a clause title (18px bold). */
export const LEGAL_TEXT_STYLES = [
  { title: 'Paragraph', value: 'normal' },
  { title: 'Indented paragraph', value: 'indent' },
  { title: 'Heading 2', value: 'h2' },
  { title: 'Heading 2, small', value: 'h2Small' },
  { title: 'Heading 3', value: 'h3' },
] as const;

/** `tag` and `marker` feed the component; editors only see the title. */
export const LEGAL_TEXT_LISTS = [
  { title: 'Bullets', value: 'bullet', tag: 'ul', marker: 'disc' },
  { title: 'Clause (number typed in the text)', value: 'clause', tag: 'ul', marker: 'none' },
  { title: 'Numbers (1, 2, 3)', value: 'number', tag: 'ol', marker: 'decimal' },
  { title: 'Letters (a, b, c)', value: 'letters', tag: 'ol', marker: 'lower-alpha' },
  { title: 'Roman numerals (i, ii, iii)', value: 'roman', tag: 'ol', marker: 'lower-roman' },
] as const;

export type LegalTextList = (typeof LEGAL_TEXT_LISTS)[number];

export function resolveLegalTextList(value: string | null | undefined): LegalTextList {
  return LEGAL_TEXT_LISTS.find((list) => list.value === value) ?? LEGAL_TEXT_LISTS[0];
}
