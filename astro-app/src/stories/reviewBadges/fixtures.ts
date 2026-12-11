import type { ReviewBadge, ReviewBadgeSet, ReviewBadgesProps } from '@components/reviewBadges/variants';

/*
 * The global Review Badges document (`reviewBadgesGlobal`, Globals → Review
 * Badges) as the GROQ projection returns it: same badges, order, descriptions,
 * links and Sanity image assets as the draft (images load from the Sanity CDN).
 * Copy and links from the live homepage section "See what other operators
 * have to say" (December 2026).
 */

const badge = (key: string, alt: string, id: string, width: number, height: number, href: string): ReviewBadge => ({
  _key: key,
  alt,
  href,
  openInNewTab: true,
  image: {
    asset: {
      _id: id,
      url: `https://cdn.sanity.io/images/rh0t6x75/production/${id.replace(/^image-/, '').replace(/-(png|jpg|webp|svg)$/, '.$1')}`,
      metadata: { dimensions: { width, height } },
    },
  },
});

export const globalReviewBadges: ReviewBadgeSet = {
  _id: 'reviewBadgesGlobal',
  _type: 'reviewBadgesGlobal',
  title: 'Review badges',
  badges: [
    badge('badgeSoftwareAdvice', 'Software Advice Front Runners 2025',
      'image-43c4e8e1d2a5d827916b4e09f5aad7787ab28dc9-800x625-svg', 800, 625,
      'https://www.softwareadvice.com/retail/web-based-point-of-sale-software-comparison/#frontrunners'),
    badge('badgeG2', 'Users love ROLLER Software on G2',
      'image-db9c4c1ddd56520f8f6c832df090859c76fbefd5-92x107-svg', 92, 107,
      'https://www.g2.com/products/roller-software/reviews?utm_source=rewards-badge'),
    badge('badgeCapterra', 'Capterra Shortlist 2025',
      'image-ec23d72540769ba82b1831ac95a2adab946d32bb-800x625-svg', 800, 625,
      'https://www.capterra.com/point-of-sale-software/shortlist'),
    badge('badgeSourceForge', 'SourceForge Leader, Summer 2026',
      'image-944a40cc6c9a7bee50b3b28f98ddc6fb9f6d51a8-286x303-svg', 286, 303,
      'https://sourceforge.net/software/product/ROLLER/'),
    badge('badgeGetApp', 'GetApp Category Leaders 2025',
      'image-edcc8575d8041bf22976955a5010f11caea206cf-800x625-svg', 800, 625,
      'https://www.getapp.com/customer-management-software/point-of-sale/category-leaders'),
    badge('badgeSlashdot', 'Slashdot Leader, Summer 2026',
      'image-1a35b75f18c906ee8471fa4a4a5502f16495f656-133x149-svg', 133, 149,
      'https://slashdot.org/software/p/ROLLER/'),
  ],
};

/** Live homepage: centred card on light blue. */
export const homepageReviewBadgesProps: ReviewBadgesProps = {
  _key: 'homeReviewBadges',
  theme: 'light',
  background: 'lightBlue',
  textColor: 'navy',
  alignment: 'center',
  layout: 'card',
  paddingTop: 'default',
  paddingBottom: 'small',
  eyebrow: { text: 'USER REVIEWS', color: 'red' },
  heading: { text: 'See what other operators have to say', level: 'h2' },
  text: 'Our third-party user reviews offer genuine insights, guiding you through the real experiences of ROLLER customers. Utilize the collective feedback to help guide your decision-making process.',
  badgeSet: globalReviewBadges,
};
