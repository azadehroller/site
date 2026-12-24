import type { PortableTextBlock } from '@portabletext/types';
import type { CardGridCard, CardGridProps } from '@components/cardGrid/variants';
import viatorLogo from './logos/viator.svg?url';
import getYourGuideLogo from './logos/getyourguide.svg?url';
import klookLogo from './logos/klook.svg?url';
import tiqetsLogo from './logos/tiqets.svg?url';

/** One plain paragraph as Portable Text. */
const paragraph = (key: string, text: string): PortableTextBlock => ({
  _key: key,
  _type: 'block',
  style: 'normal',
  markDefs: [],
  children: [{ _key: `${key}s`, _type: 'span', text, marks: [] }],
});

/** Live roller.software/features/api-integrations "API Subscription Plans". */
const apiPlans: CardGridCard[] = [
  ['apiLite', 'API Lite', '5,000 API calls per month'],
  ['apiPro', 'API PRO', '25,000 API calls per month'],
  ['apiPremium', 'API PREMIUM', '100,000 API calls per month'],
  ['apiEnterprise', 'API ENTERPRISE', '500,000 API calls per month'],
].map(([key, title, text]) => ({
  _key: key,
  title,
  text,
  link: { label: 'Get started', href: '/get-started' },
}));

export const apiPlansCardGridProps: CardGridProps = {
  _key: 'apiPlans',
  eyebrow: 'PRICING',
  heading: 'API Subscription Plans',
  text: [paragraph('apiText', 'API usage is an add-on feature to an existing ROLLER subscription.')],
  cards: apiPlans,
  cardStyle: 'card',
  columns: '4',
  headingAlign: 'center',
  linkStyle: 'button',
  background: 'softBlue',
};

/** Live roller.software/features/channel-management "Meet our OTA partners". */
const otaPartners: CardGridCard[] = [
  ['viator', 'Viator', 'A Tripadvisor company, trusted by millions to book tours and activities worldwide.', viatorLogo],
  ['getyourguide', 'GetYourGuide', 'A global marketplace, helping travellers buy tickets, tours, and activities.', getYourGuideLogo],
  ['klook', 'Klook', 'A mobile-first platform, popular with younger audiences booking experiences in Asia-Pacific.', klookLogo],
  ['tiqets', 'Tiqets', 'A platform focused on museums and cultural attractions, with instant mobile ticketing.', tiqetsLogo],
].map(([key, title, text, logo]) => ({
  _key: key,
  title,
  text,
  // Decorative: the title names the partner.
  image: { asset: { url: logo }, alt: '' },
  link: { label: 'Learn more', href: `/integrations/partner/${key}` },
}));

export const otaPartnersCardGridProps: CardGridProps = {
  _key: 'otaPartners',
  heading: 'Meet our OTA partners',
  text: [
    {
      _key: 'otaText',
      _type: 'block',
      style: 'normal',
      markDefs: [{ _key: 'otaLink', _type: 'link', href: '/integrations?f_categories=channel-management' }],
      children: [
        { _key: 'otaText1', _type: 'span', text: 'Explore how our ', marks: [] },
        { _key: 'otaText2', _type: 'span', text: 'OTA partners', marks: ['otaLink'] },
        {
          _key: 'otaText3',
          _type: 'span',
          text: ' can bring your venue more visibility and bookings. Here are some of the partners we work with.',
          marks: [],
        },
      ],
    },
  ],
  cards: otaPartners,
  cardStyle: 'plain',
  columns: '4',
  headingAlign: 'left',
  titlePlacement: 'inline',
  linkStyle: 'arrow',
  background: 'softBlue',
  paddingTop: 'none',
};

const HSFS = 'https://www.roller.software/hs-fs/hubfs';

/** Live HubSpot logo at the story box (148 x 80), 2x. */
const storyLogo = (file: string) => ({
  asset: {
    url: `${HSFS}/${file}?width=296&height=160&name=${file}`,
    metadata: { dimensions: { width: 296, height: 160 } },
  },
});

/**
 * Live roller.software/industries/adventure-parks-software "We work with the
 * best in the business" (two quote modules), read 2026-12-20. Logos are
 * live's HubSpot files until the pages are built in Sanity (batch I2). Story
 * links stay plain blog URLs (D7).
 */
export const adventureParksStoriesCardGridProps: CardGridProps = {
  _key: 'adventureStories',
  heading: 'We work with the best in the business',
  text: [
    paragraph(
      'adventureStoriesText',
      'ROLLER is the trusted adventure park management partner for leading brands worldwide.',
    ),
  ],
  cards: [
    {
      _key: 'treeclimb',
      // Decorative: the headline already names the customer.
      image: { ...storyLogo('Treeclimb.png'), alt: '' },
      title: 'TreeClimb automates 90% of transactions with ROLLER’s online tools',
      link: { label: 'Read the full story', href: '/blog/treeclimb' },
    },
    {
      _key: 'conifox',
      image: { ...storyLogo('Conifox.png'), alt: '' },
      title: 'Conifox Adventure Park saves 312 hours of party admin per year with ROLLER',
      link: { label: 'See how they did it', href: '/blog/case-study-whoazone' },
    },
  ],
  cardStyle: 'story',
  columns: '2',
  headingAlign: 'left',
  background: 'lightBlue',
  paddingTop: 'default',
  paddingBottom: 'none',
};

const HUBFS = 'https://www.roller.software/hubfs';

/** Live 416 x 220 card picture. Decorative: the title names the card. */
const cardPicture = (file: string) => ({
  asset: { url: `${HUBFS}/${file}`, metadata: { dimensions: { width: 416, height: 220 } } },
  alt: '',
});

/** Live roller.software/solutions/enterprise "Built for your needs" (read 2026-12-24). */
export const enterpriseValueCardsProps: CardGridProps = {
  _key: 'enterpriseValueCards',
  eyebrow: 'One unified system',
  heading: 'Built for your needs',
  text: [
    paragraph(
      'enterpriseValueText',
      'Discover how ROLLER helps enterprises create joy at scale and exceed expectations with ease.',
    ),
  ],
  cards: [
    {
      _key: 'utility',
      image: cardPicture('more-than-a-utility.png'),
      title: 'More than a utility',
      text: 'Our open API means no dead ends—your options are limitless for creating seamless, customized experiences.',
      link: { label: 'Learn more', href: '/features/api-integrations' },
    },
    {
      _key: 'innovation',
      image: cardPicture('innovation-for-modern-enterprises.png'),
      title: 'Innovation for modern enterprises',
      text: 'Experience an agile and thoughtful roadmap shaped by your needs and industry trends.',
      link: { label: 'Learn more', href: '/blog/tag/product-updates' },
    },
    {
      _key: 'user',
      image: cardPicture('boost-revenue.png'),
      title: 'Tech that puts the user first',
      text: 'Easy to use for staff and frictionless for guests, resulting in less admin and more smiles.',
      link: { label: 'Learn more', href: '/blog/case-study-lost-island' },
    },
  ],
  cardStyle: 'image',
  columns: '3',
  headingAlign: 'left',
  headingSize: 'medium',
  background: 'darkBlue',
};

/** Live roller.software/solutions/enterprise "Happier guests = happier operators". */
export const enterpriseQuotesProps: CardGridProps = {
  _key: 'enterpriseQuotes',
  eyebrow: 'See what other operators have to say',
  heading: 'Happier guests = happier operators',
  text: [
    paragraph(
      'enterpriseQuotesText',
      'The proof of ROLLER’s powerful platform and simplified operations are in the smiles we help create and the growth we unlock for enterprises and franchises around the world.',
    ),
  ],
  cards: [
    {
      _key: 'oakvale',
      image: { ...storyLogo('Oakvale@2x.png'), alt: '' },
      title:
        'Going from the previous reservations system to ROLLER, our wildlife encounters were up 300% in the first six months.',
      quoterName: 'Elyss Larkham',
      quoterPosition: 'Business Development Manager, Oakvale Wildlife Park',
    },
    {
      _key: 'lume',
      image: { ...storyLogo('The-Lume-on-dark.png'), alt: '' },
      title:
        "We have rich data coming through, which is invaluable in assessing the impact of our campaigns. It's gone a long way in shaping our advertising spend.",
      quoterName: 'Josh Ogilvie',
      quoterPosition: 'General Manager, THE LUME',
    },
  ],
  cardStyle: 'story',
  columns: '2',
  headingAlign: 'left',
  background: 'darkBlue',
  paddingBottom: 'none',
};
