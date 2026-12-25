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
