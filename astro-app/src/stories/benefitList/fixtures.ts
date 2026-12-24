import type { BenefitListItem, BenefitListProps } from '@components/benefitList/variants';
import benefitIcon1 from './icons/benefit-1.svg?url';
import benefitIcon2 from './icons/benefit-2.svg?url';
import benefitIcon3 from './icons/benefit-3.svg?url';
import benefitIcon4 from './icons/benefit-4.svg?url';
import supportIcon1 from './icons/support-1.svg?url';
import supportIcon2 from './icons/support-2.svg?url';
import supportIcon3 from './icons/support-3.svg?url';
import supportIcon4 from './icons/support-4.svg?url';

/**
 * Live roller.software/industries/adventure-parks-software "Discover the
 * benefits …" (results-list module), read 2026-12-20. Copy, link labels and
 * targets as live, except the two /get-started/ links lose their trailing
 * slash (site rule). /online-ticketing-and-bookings is live's 301 target,
 * kept as live (D8). Icons: live's inline SVGs saved as files (one per
 * benefit, DQ-6a). The image is live's HubSpot file until the pages are
 * built in Sanity (batch I2).
 */
export const adventureParksBenefits: BenefitListItem[] = [
  {
    _key: 'adventure1',
    icon: { asset: { url: benefitIcon1 } },
    title: "Easy-to-use for both guests and staff",
    text: "ROLLER’s easy-to-use adventure park management software helps seasonal staff get up and running quickly without hours of training. Plus, our point-of-sale software is intuitive and links to online bookings, making it a breeze to get guests into your park quickly.",
    linkLabel: "See for yourself",
    linkHref: "/get-started",
  },
  {
    _key: 'adventure2',
    icon: { asset: { url: benefitIcon2 } },
    title: "Full-swing, no matter the season",
    text: "ROLLER makes it easy to grow your revenue year-round. Stay open rain or shine by adapting your product offering to the time of year. And you can seamlessly bundle experiences, offer add-on activities, or upsell food and beverages to maximize spend per guest.",
    linkLabel: "Grow your business",
    linkHref: "/get-started",
  },
  {
    _key: 'adventure3',
    icon: { asset: { url: benefitIcon3 } },
    title: "Grow direct sales and improve conversion",
    text: "Maximize conversion rates with ROLLER’s modern online booking functionality, offering all major payment methods, Buy Now Pay Later services, and digital wallets – allowing guests to pay how they want.",
    linkLabel: "Learn more",
    linkHref: "/online-ticketing-and-bookings",
  },
  {
    _key: 'adventure4',
    icon: { asset: { url: benefitIcon4 } },
    title: "Utilize data to boost adventure park return visits",
    text: "ROLLER collects all your data – bookings, waivers, and guest feedback – into one place. This makes it easy to personalize your marketing communications and keep guests coming back for more.",
    linkLabel: "Increase return visits",
    linkHref: "/features/crm-experience",
  },
];

export const adventureParksBenefitListProps: BenefitListProps = {
  _key: 'adventureBenefits',
  heading: 'Discover the benefits of modern, all-in-one adventure park management software',
  headingLevel: 'h2',
  items: adventureParksBenefits,
  image: {
    asset: {
      url: 'https://www.roller.software/hubfs/4%20bullet%20section-min.png',
    },
    alt: 'Child on a zipline',
  },
  imageSide: 'right',
  background: 'softBlue',
  paddingTop: 'default',
  paddingBottom: 'default',
};

/**
 * Live roller.software/solutions/enterprise "We're invested in your success",
 * read 2026-12-24: no image, no links, pale blue icons (live's inline SVGs).
 */
export const supportGridProps: BenefitListProps = {
  _key: 'supportGrid',
  eyebrow: 'Peace of mind',
  heading: 'We’re invested in your success',
  headingLevel: 'h2',
  intro: 'Our mission is to support you. Here’s how we do it.',
  background: 'navyGradient',
  items: [
    {
      _key: 'support1',
      icon: { asset: { url: supportIcon1 } },
      title: 'Dedicated customer experience team',
      text: 'Your dedicated customer success manager is just as invested in your brand as you are.',
    },
    {
      _key: 'support2',
      icon: { asset: { url: supportIcon2 } },
      title: '24/7 global support',
      text: 'Partner with a team that is here for you whenever you need.',
    },
    {
      _key: 'support3',
      icon: { asset: { url: supportIcon3 } },
      title: 'Top-tier compliance',
      text: 'Rest assured that your data is in good hands with our proactive approach to mitigating risks.',
    },
    {
      _key: 'support4',
      icon: { asset: { url: supportIcon4 } },
      title: 'Feature-rich and fast',
      text: 'Our constant innovation and dedicated, global team allow us to meet your needs so that your brand stays at the forefront of the industry.',
    },
  ],
};
