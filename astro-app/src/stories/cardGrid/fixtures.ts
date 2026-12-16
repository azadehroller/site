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
