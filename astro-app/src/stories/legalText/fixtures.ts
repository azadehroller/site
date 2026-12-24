import type { LegalTextBlock } from '../../sanity/types';

let key = 0;
const block = (text: string, extra: Record<string, unknown> = {}) => ({
  _type: 'block',
  _key: `b${key++}`,
  style: 'normal',
  markDefs: [],
  children: [{ _type: 'span', _key: 's0', text, marks: [] }],
  ...extra,
});
const item = (listItem: string, level: number, text: string, extra = {}) => block(text, { listItem, level, ...extra });

/** Clauses with typed numbers, then the automatic letters and roman numerals of /dpa. */
export const listsProps = {
  _type: 'legalTextBlock',
  _key: 'lists',
  body: [
    block('Definitions', { style: 'h2' }),
    item('clause', 1, '1. Services'),
    item('clause', 2, '1.1 The services are described in the order form.'),
    // A heading style on a list item must not repeat its text.
    item('clause', 1, '', {
      style: 'h2Small',
      children: [
        { _type: 'span', _key: 's0', text: '2. ', marks: ['strong'] },
        { _type: 'span', _key: 's1', text: 'Fees', marks: [] },
      ],
    }),
    block('Data protection', { style: 'h2Small' }),
    item('bullet', 1, 'Processing'),
    item('letters', 2, 'Instructions'),
    item('letters', 2, 'Security'),
    item('roman', 3, 'Encryption'),
    item('roman', 3, 'Access control'),
    item('letters', 2, 'Audits'),
  ],
} as unknown as LegalTextBlock;

/** A table with a line break inside a cell, and the links on the left. */
export const tableAndSidebarProps = {
  _type: 'legalTextBlock',
  _key: 'table',
  sidebarHeading: 'Legal Information',
  sidebarLinks: [
    { _key: 'l1', label: 'RPP Terms', href: '/rpp-terms' },
    { _key: 'l2', label: 'Privacy Policy', href: '/privacy-policy' },
  ],
  body: [
    block('The governing law depends on where the venue is.'),
    {
      _type: 'legalTable',
      _key: 't1',
      label: 'Governing law',
      html: '<table><tbody><tr><th scope="col">Territory</th><th scope="col">Law</th></tr><tr><td>Line one\nline two</td><td>Victoria, Australia</td></tr></tbody></table>',
    },
  ],
} as unknown as LegalTextBlock;
