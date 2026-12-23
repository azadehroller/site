import type { PortableTextBlock } from '@portabletext/types';
import type { StandaloneTwoColumnProps } from '@components/standaloneTwoColumn/variants';

export function storyParagraph(...texts: string[]): PortableTextBlock[] {
  return texts.map((text, index) => ({
    _type: 'block',
    _key: `p${index}`,
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: `s${index}`, text, marks: [] }],
  }));
}

export const storyImage = {
  asset: { url: '/images/placeholder.webp' },
  alt: 'Placeholder',
};

export const storyLogo = {
  asset: { url: '/images/placeholder.webp' },
  alt: 'Venue logo',
};

export const baseStandaloneTwoColumnProps: StandaloneTwoColumnProps = {
  theme: 'light',
  background: 'white',
  textColor: 'navy',
  mediaSide: 'right',
  mediaOnTopMobile: false,
  mediaType: 'image',
  image: storyImage,
  imageLoading: 'eager',
  eyebrow: { text: 'Online ticket booking', color: 'red' },
  heading: { text: 'Increase your online conversion rate', size: 'normal' },
  body: storyParagraph(
    'Sell more tickets online with a booking flow designed for attractions — less friction for guests, more revenue for you.',
  ),
  bodySize: 'normal',
  buttons: [{ label: 'Learn more', style: 'transparentRedArrow', link: { href: '#' } }],
};

/*
 * Live roller.software homepage sections built with this block.
 * Copy is taken from the live page; images are placeholders.
 */

export const homepageHeroProps: StandaloneTwoColumnProps = {
  theme: 'dark',
  background: 'navy',
  textColor: 'white',
  layout: 'equal',
  paddingBottom: 'none',
  mediaSide: 'right',
  mediaOnTopMobile: false,
  mediaType: 'image',
  image: { ...storyImage, alt: 'ROLLER online ticketing on a phone' },
  imageLoading: 'eager',
  imageShadow: false,
  heading: {
    text: 'The platform powering 3,500+ thriving attractions',
    size: 'normal',
    level: 'h1',
  },
  body: storyParagraph(
    'Everything your venue needs to move faster, simplify operations, and grow with confidence.',
  ),
  bodySize: 'large',
  buttons: [
    { label: 'Get started', style: 'red', link: { href: '/get-started' } },
    { label: 'See all features', style: 'white', link: { href: '/features' } },
  ],
};

export const homepageLaunchRowProps: StandaloneTwoColumnProps = {
  theme: 'light',
  background: 'lightBlue',
  textColor: 'navy',
  layout: 'equal',
  paddingTop: 'small',
  paddingBottom: 'none',
  mediaSide: 'left',
  mediaOnTopMobile: true,
  mediaType: 'image',
  image: { ...storyImage, alt: 'November 2026 product launch' },
  imageShadow: false,
  eyebrow: { text: 'November 2026 Product launch', color: 'blue' },
  heading: { text: 'Put automation to work', size: 'normal', level: 'h2' },
  body: storyParagraph(
    'ROLLER puts automation to work across your operation, so your team has more time for guests and you get more growth from what you already have.',
    'Answer inquiries and take bookings around the clock with Guest Agent, bring more guests back with new Loyalty and Memberships features, open new booking channels with Reseller Portal, and join the waitlist to automate your day-to-day tasks with Workflows.',
  ),
  bodySize: 'large',
  buttons: [
    {
      label: 'Explore product launch',
      style: 'blueArrow',
      link: { href: '/product-launch/november-2026' },
    },
  ],
};

const homepageFeatureRowBase: StandaloneTwoColumnProps = {
  theme: 'light',
  background: 'lightBlue',
  textColor: 'navy',
  layout: 'equal',
  paddingTop: 'small',
  paddingBottom: 'none',
  mediaOnTopMobile: true,
  mediaType: 'image',
  imageShadow: false,
  bodySize: 'large',
};

export const homepageFeatureRows: StandaloneTwoColumnProps[] = [
  {
    ...homepageFeatureRowBase,
    mediaSide: 'right',
    image: { ...storyImage, alt: 'Online ticket booking system' },
    eyebrow: { text: 'Online ticket booking system', color: 'red' },
    heading: { text: 'Increase your online revenue', size: 'normal', level: 'h2' },
    body: storyParagraph(
      'ROLLER’s intuitive design, flexible bookings, and add-on sales deliver a powerful, easy-to-use ticketing experience for your team and guests.',
    ),
    stat: {
      number: '30%',
      label: 'increase in average online revenue',
      suffix: 'with ROLLER',
      placement: 'content',
    },
    quote: {
      quoteText:
        '“We are making money while we sleep! We get an extra $600-$700 per day from online bookings, and we don’t have to chase them up since all of it is straightforward for the guest.”',
      quoterName: 'Jessica McDonald',
      quoterPosition: 'Owner & Operator, Lollipops Playland Penrith',
      quoterLogo: { ...storyLogo, alt: 'Lollipops Playland' },
    },
    buttons: [
      {
        label: 'Learn about online bookings',
        style: 'transparentRedArrow',
        link: { href: '/features/online-ticket-system' },
      },
    ],
  },
  {
    ...homepageFeatureRowBase,
    mediaSide: 'left',
    image: { ...storyImage, alt: 'Ticketing point-of-sale system' },
    eyebrow: { text: 'Ticketing POS system', color: 'red' },
    heading: { text: 'Sell faster & keep lines flowing', size: 'normal', level: 'h2' },
    body: storyParagraph(
      'A fully-integrated point-of-sale interface allows you to seamlessly manage guest bookings while selling everything from tickets to food and beverage, merchandise, parties, memberships, and more.',
    ),
    quote: {
      quoteText:
        '“We no longer have to manually manage capacity from both POS and online bookings because everything is integrated and done automatically. We’ve also drastically reduced the time it takes to verify a waiver, improving the overall guest experience.”',
      quoterName: 'Antonio Sañudo',
      quoterPosition: 'Head of Marketing, Urban Planet Jump',
      quoterLogo: { ...storyLogo, alt: 'Urban Planet' },
    },
    buttons: [
      { label: 'Explore point-of-sale', style: 'transparentRedArrow', link: { href: '/features/pos' } },
    ],
  },
  {
    ...homepageFeatureRowBase,
    mediaSide: 'right',
    paddingBottom: 'default',
    image: { ...storyImage, alt: 'Multi-venue management system' },
    eyebrow: { text: 'Multi-venue management system', color: 'red' },
    heading: { text: 'Save time managing multiple venues', size: 'normal', level: 'h2' },
    body: storyParagraph(
      'Ensure the consistency of your brand across all locations and publish changes with ease, reducing the risk of manual errors, all while maintaining visibility and control from one HQ account.',
    ),
    buttons: [
      {
        label: 'Learn about multi-venue efficiency',
        style: 'transparentRedArrow',
        link: { href: '/features/multi-venue-management' },
      },
    ],
  },
];

/** Live /industries (E1): heading on the left, quote with a round portrait in the other column. */
export const portraitQuoteProps: StandaloneTwoColumnProps = {
  theme: 'light',
  background: 'lightBlue',
  textColor: 'navy',
  layout: 'equal',
  rowMode: 'single',
  mediaSide: 'right',
  mediaType: 'image',
  heading: { text: 'Trusted by over 3,800 venues worldwide', level: 'h2', size: 'medium', wrap: 'fill' },
  quote: {
    quoteText:
      '"Switching to ROLLER is 100% the best thing we\'ve done for our business. It\'s a no-brainer - there\'s nothing else on the market like ROLLER."',
    quoterName: 'Ross Anderson',
    quoterPosition: 'Managing Director, Innoflate & Pinz Bowling Group',
    quoterLogo: {
      asset: {
        url: 'https://cdn.sanity.io/images/rh0t6x75/production/14e7c72c92bf542e249d7f26e8a09c831e5d084e-288x288.png',
        metadata: { dimensions: { width: 288, height: 288 } },
      },
      alt: 'Portrait of Ross Anderson',
    },
    imageStyle: 'portrait',
    placement: 'column',
    lineColor: 'blue',
    bold: true,
    size: 'large',
  },
  paddingTop: 'default',
  paddingBottom: 'small',
};
