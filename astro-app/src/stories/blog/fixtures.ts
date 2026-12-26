/** Sample blog blocks, one of each type an editor can add to a post. */
const block = (key: string, text: string, style = 'normal', listItem?: string) => ({
  _type: 'block',
  _key: key,
  style,
  markDefs: [],
  children: [{ _type: 'span', _key: `${key}-s`, text, marks: [] }],
  ...(listItem && { listItem, level: 1 }),
});

export const textBlock = {
  _type: 'blogTextBlock',
  _key: 'text',
  content: [
    block('h2', 'What makes guests come back', 'h2'),
    block('p1', 'Guests return to venues that make every step easy, from booking online to walking out of the door.'),
    block('h3', 'Start with the basics', 'h3'),
    block('l1', 'Keep the checkout short', 'normal', 'bullet'),
    block('l2', 'Greet every guest on arrival', 'normal', 'bullet'),
    block('q1', 'A plain quote inside the text.', 'blockquote'),
  ],
};

/** Styles kept from HubSpot: a whole heading, some words, a list item and a table. */
const styled = (key: string, css: string, text: string, style = 'normal', listItem?: string) => ({
  ...block(key, text, style, listItem),
  markDefs: [
    { _type: 'blockStyle', _key: 'whole', css },
    { _type: 'textStyle', _key: 'words', css: 'color: #e84b4c; font-size: 20px' },
  ],
  children: [
    { _type: 'span', _key: `${key}-a`, text, marks: ['whole'] },
    { _type: 'span', _key: `${key}-b`, text: ' Some words differ.', marks: ['whole', 'words'] },
  ],
});

export const keptStyleBlocks = [
  {
    _type: 'blogTextBlock',
    _key: 'kept',
    content: [
      styled('k1', 'font-size: 18px; font-weight: normal', 'A heading shown as normal text.', 'h2'),
      styled('k2', 'text-align: center', 'A centred paragraph.'),
      styled('k3', 'font-size: 24px', 'A larger list item.', 'normal', 'bullet'),
    ],
  },
  {
    _type: 'blogTableData',
    _key: 'kept-table',
    css: 'width: 60%; margin-left: auto; margin-right: auto',
    headers: ['Day', 'Bookings'],
    headerCss: ['background-color: #d9d9d9', 'text-align: center'],
    rows: [{ _type: 'tableRow', _key: 'r1', cells: [
      { _key: 'a', css: 'border: 1px solid #000000', content: [block('c1', 'Saturday')] },
      { _key: 'b', css: 'border: 1px solid #000000; padding: 4px', content: [block('c2', '120')] },
    ] }],
  },
];

export const takeawaysBlock = {
  _type: 'blogKeyTakeawaysBlock',
  _key: 'takeaways',
  title: 'Key takeaways',
  content: [
    block('t1', 'Online bookings are worth more than walk-ins', 'normal', 'bullet'),
    block('t2', 'Memberships bring guests back', 'normal', 'bullet'),
  ],
};

export const quoteBlock = {
  _type: 'blogQuoteBlock',
  _key: 'quote',
  quote: 'It has changed how we run our weekends.',
  personName: 'Sam Taylor',
  personTitle: 'Owner, Example Park',
};

export const tableBlock = {
  _type: 'blogTableData',
  _key: 'table',
  headers: ['Day', 'Bookings'],
  showStripes: true,
  rows: [
    { _type: 'tableRow', _key: 'r1', cells: [{ _key: 'a', content: [block('c1', 'Saturday')] }, { _key: 'b', content: [block('c2', '120')] }] },
    { _type: 'tableRow', _key: 'r2', cells: [{ _key: 'a', content: [block('c3', 'Sunday')] }, { _key: 'b', content: [block('c4', '95')] }] },
  ],
};

export const faqBlock = {
  _type: 'blogFAQBlock',
  _key: 'faq',
  title: 'FAQs',
  expandFirst: true,
  items: [
    { _key: 'f1', question: 'How long does it take to open a venue?', answer: [block('a1', 'Most venues take 12 to 18 months.')] },
    { _key: 'f2', question: 'Do I need a waiver?', answer: [block('a2', 'Yes, for most active attractions.')] },
  ],
};

export const buttonBlock = { _type: 'blogButtonBlock', _key: 'button', text: 'Book a demo', url: '/get-started' };

export const videoBlock = { _type: 'blogVideoBlock', _key: 'video', videoType: 'wistia', videoId: '9r44t44kxz', aspectRatio: '16:9' };

export const everyBlock = [
  textBlock,
  takeawaysBlock,
  quoteBlock,
  tableBlock,
  { _type: 'divider', _key: 'divider' },
  videoBlock,
  buttonBlock,
  faqBlock,
];
