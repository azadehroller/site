import type { PortableTextBlock } from '@portabletext/types';
import type { FaqBlockProps } from '@components/faqBlock/variants';

/** One Portable Text paragraph with a fixed key. */
export function paragraph(key: string, text: string): PortableTextBlock {
  return {
    _type: 'block',
    _key: key,
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: `${key}-span`, text, marks: [] }],
  };
}

/*
 * Live roller.software/get-started FAQ section (December 2026). Heading,
 * questions and answers are verbatim from the live page, in live order, with
 * its curly apostrophes ("You’ll", "you’ll"). Each answer is one paragraph.
 * Live's answer 2 ends in a trailing space; it is trimmed here (it does not
 * render). All items closed, like live.
 */
export const getStartedFaqBlockProps: FaqBlockProps = {
  _key: 'getStartedFaq',
  theme: 'light',
  background: 'lightBlue',
  paddingTop: 'default',
  paddingBottom: 'default',
  openFirst: false,
  heading: 'Frequently asked questions about booking a ROLLER demo',
  items: [
    {
      _key: 'after-submit',
      question: 'What happens after I submit the demo request form?',
      answer: [
        paragraph(
          'after-submit-p1',
          'After you submit the form, a ROLLER team member will contact you to schedule a short discovery call. This 15-minute call helps us understand your venue, operations, and goals. You’ll then be booked into a personalized demo with a platform specialist, tailored to your venue type, size, and business needs.',
        ),
      ],
    },
    {
      _key: 'demo-length',
      question: 'How long does a ROLLER demo take?',
      answer: [
        paragraph(
          'demo-length-p1',
          'A ROLLER demo typically takes up to 60 minutes. Before the demo, you’ll have a short 15-minute discovery call so we can tailor the demo to your venue and priorities.',
        ),
      ],
    },
    {
      _key: 'venue-types',
      question: 'What types of venues use ROLLER?',
      answer: [
        paragraph(
          'venue-types-p1',
          'ROLLER is used by a wide range of attraction venues, including family entertainment centers, trampoline parks, amusement and theme parks, water parks, wake parks, aqua parks, museums, zoos, aquariums, climbing gyms, play centers, soft play venues, roller skating rinks, go-karting tracks, bowling alleys, adventure parks, minigolf venues, and other competitive social entertainment venues.',
        ),
      ],
    },
    {
      _key: 'replace-systems',
      question: 'Can ROLLER replace multiple systems?',
      answer: [
        paragraph(
          'replace-systems-p1',
          'Yes. ROLLER is an all-in-one platform that combines online bookings, POS, memberships, waivers, payments, reporting, and more in a single system. This helps operators reduce manual admin and streamline day-to-day operations.',
        ),
      ],
    },
  ],
};

/** An answer using every allowed format: bold, italic, a link and a bullet list. */
export const richAnswer: PortableTextBlock[] = [
  {
    _type: 'block',
    _key: 'rich-p1',
    style: 'normal',
    markDefs: [{ _type: 'link', _key: 'pricing-link', href: '/pricing' }],
    children: [
      { _type: 'span', _key: 'rich-s1', text: 'Yes. ROLLER combines ', marks: [] },
      { _type: 'span', _key: 'rich-s2', text: 'online bookings', marks: ['strong'] },
      { _type: 'span', _key: 'rich-s3', text: ' and ', marks: [] },
      { _type: 'span', _key: 'rich-s4', text: 'point of sale', marks: ['em'] },
      { _type: 'span', _key: 'rich-s5', text: ' in one system. See ', marks: [] },
      { _type: 'span', _key: 'rich-s6', text: 'pricing and plans', marks: ['pricing-link'] },
      { _type: 'span', _key: 'rich-s7', text: '.', marks: [] },
    ],
  },
  {
    _type: 'block',
    _key: 'rich-li1',
    style: 'normal',
    listItem: 'bullet',
    level: 1,
    markDefs: [],
    children: [{ _type: 'span', _key: 'rich-li1-s', text: 'Memberships and waivers', marks: [] }],
  },
  {
    _type: 'block',
    _key: 'rich-li2',
    style: 'normal',
    listItem: 'bullet',
    level: 1,
    markDefs: [],
    children: [{ _type: 'span', _key: 'rich-li2-s', text: 'Payments and reporting', marks: [] }],
  },
];

/**
 * Live roller.software/industries/adventure-parks-software FAQ (read
 * 2026-12-20): soft blue (#EBF2FE), the background on 18 of the 24 live
 * industry FAQs. Copy verbatim; live's trailing non-breaking spaces trimmed.
 */
export const adventureParksFaqBlockProps: FaqBlockProps = {
  _key: 'adventureFaq',
  theme: 'light',
  background: 'softBlue',
  paddingTop: 'default',
  paddingBottom: 'default',
  eyebrow: 'NEED SOME HELP?',
  heading: 'Frequently Asked Adventure Park Software Questions',
  openFirst: false,
  items: [
    {
      _key: 'adventureFaq1',
      question: "How can adventure park management software benefit my business?",
      answer: [paragraph('adventureFaq1a', "Adventure park management software like ROLLER can significantly benefit your business by enhancing online booking systems to increase conversion rates, integrating POS systems for streamlined operations, and the easy-to-use interface makes training seasonal staff a breeze. These features can help save time, boost revenue, and improve guest experiences.")],
    },
    {
      _key: 'adventureFaq2',
      question: "What features does ROLLER software offer for adventure park management?",
      answer: [paragraph('adventureFaq2a', "ROLLER software offers features tailored for adventure park management, including online ticketing, POS systems, guest management, CRM, and reporting tools. These features aim to streamline operations, enhance guest experiences, and optimize revenue generation.")],
    },
    {
      _key: 'adventureFaq3',
      question: "Can ROLLER software handle group bookings, events, and birthday parties at my adventure park?",
      answer: [paragraph('adventureFaq3a', "ROLLER software enhances the online booking experience by making it seamless and straightforward, catering to individual and group needs. It simplifies group check-ins, ensuring a smooth process for attendees of events, birthday parties, or group outings at adventure parks. This streamlined approach aims to improve guest satisfaction and operational efficiency.")],
    },
    {
      _key: 'adventureFaq4',
      question: "What type of customer support is available with ROLLER software?",
      answer: [paragraph('adventureFaq4a', "ROLLER support is available 24/7 through our support ticketing system, and for more immediate or critical issues, phone support is provided through a regional local number.")],
    },
    {
      _key: 'adventureFaq5',
      question: "Is ROLLER software customizable to meet the unique needs of my adventure park?",
      answer: [paragraph('adventureFaq5a', "ROLLER software is designed to be adaptable, aiming to meet the specific requirements of adventure parks. It offers customizable features that allow for tailoring to the unique needs of each venue, enhancing both the guest experience and operational efficiency.")],
    },
  ],
};
