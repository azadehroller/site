import type { PortableTextBlock } from '@portabletext/types';
import type { BookingFormProps, BookingSchedulerSettings } from '@components/bookingForm/variants';

/*
 * Live roller.software/get-started hero "ROLLER in 30 seconds" (December 2026).
 * Copy is verbatim from the live page. No HubSpot form is attached: on
 * localhost the block would load the real production form, and a test
 * submission from Storybook would create a real CRM contact.
 */

let keyCounter = 0;
const key = () => `story${(keyCounter += 1)}`;

function paragraph(...spans: Array<string | { bold: string }>): PortableTextBlock {
  return {
    _type: 'block',
    _key: key(),
    style: 'normal',
    markDefs: [],
    children: spans.map((span) =>
      typeof span === 'string'
        ? { _type: 'span', _key: key(), text: span, marks: [] }
        : { _type: 'span', _key: key(), text: span.bold, marks: ['strong'] },
    ),
  };
}

const bullet = (text: string): PortableTextBlock => ({
  ...paragraph(text),
  listItem: 'bullet',
  level: 1,
});

export const getStartedBody: PortableTextBlock[] = [
  paragraph('Need a quick overview of how ROLLER helps venues grow? We’ve got you covered!'),
  paragraph({ bold: 'Online bookings + POS = Higher revenue' }),
  paragraph('Intuitive journeys make it easy for guests to book online and in-venue, purchase add-ons, and check out quickly.'),
  paragraph({ bold: 'Unified system + analytics = Streamlined operations' }),
  paragraph('Our platform gives you everything you need in one intuitive system, including integrated payments, multi-site management, and intelligent reporting.'),
  paragraph({ bold: 'Memberships + parties = Happier guests' }),
  paragraph('Offer guests modern features, with intuitive party bookings, enticing memberships, fast check-ins through digital waivers, and convenient self-service.'),
  paragraph('Simply complete the form to discuss your venue’s goals and get a personalized demo.'),
  paragraph(
    { bold: 'Ready to go? Call our sales team today to get started.' },
    '\n\nUS sales number: ',
    { bold: '+1 833 451 4741' },
    '\nUK sales number: ',
    { bold: '+44 7426 441 542' },
    '\nAU sales number: ',
    { bold: '+61 468 014 312' },
  ),
];

/*
 * Live scheduler links (December 2026), copied as-is: the FR and DE slugs look
 * crossed on live, and the EMEA link is the "apac-clone" event. The scheduler
 * only renders with a form, so stories never load Calendly (a booking from a
 * story would be a real meeting and a real HubSpot tag).
 */
export const getStartedScheduler: BookingSchedulerSettings = {
  enabled: true,
  defaultRegion: 'AMER',
  regions: [
    { region: 'AMER', bookingUrl: 'https://calendly.com/reachouttoroller/roller-meeting' },
    { region: 'APAC', bookingUrl: 'https://calendly.com/reachouttoroller/roller-meeting-apac' },
    { region: 'EMEA', bookingUrl: 'https://calendly.com/reachouttoroller/roller-meeting-apac-clone' },
  ],
  countryOverrides: [
    { country: 'FR', bookingUrl: 'https://calendly.com/reachouttoroller/roller-meeting-germany-clone' },
    { country: 'DE', bookingUrl: 'https://calendly.com/reachouttoroller/roller-meeting-emea-clone' },
  ],
  bookedTagFormId: '48a28f64-ceaf-4249-90c7-fbfd7a10aec3',
};

export const getStartedBookingFormProps: BookingFormProps = {
  _key: 'getStartedHero',
  heading: 'ROLLER in 30 seconds',
  body: getStartedBody,
  form: null,
  anchorId: 'book-a-demo',
  scheduler: getStartedScheduler,
};

/** Live /solutions/enterprise "Ready to get started?" (copy as live, December 2026). No form, as above. */
export const enterpriseSectionProps: BookingFormProps = {
  _key: 'enterpriseSection',
  layout: 'section',
  eyebrow: 'Power up your enterprise',
  heading: 'Ready to get started?',
  body: [
    paragraph(
      "We've built innovative, easy-to-use tools to help enterprises like yours effectively run their business, drive revenue growth, and deliver amazing guest experiences. Here's what ROLLER can help you achieve:",
    ),
    bullet('Increase online conversion rate'),
    bullet('Drive repeat visitation'),
    bullet('Increase in online conversion rate'),
    bullet('Stay on the cutting edge with innovative features'),
    bullet('Peace of mind with next-level security and support'),
    paragraph('Simply complete the form to discuss your enterprise’s goals and get a personalized demo.'),
  ],
  form: null,
};
