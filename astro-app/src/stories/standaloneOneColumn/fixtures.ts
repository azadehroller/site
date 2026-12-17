import type { StandaloneOneColumnProps } from '@components/standaloneOneColumn/variants';
import { storyImage, storyParagraph } from '../standaloneTwoColumn/fixtures';

/*
 * Features index heading-only sections (live roller.software/features).
 * "USER REVIEWS" copy is the live text (same as the Review Badges fixtures).
 * "CUSTOMER STORY" uses only the opening sentence of the live text.
 */

export const userReviewsIntroProps: StandaloneOneColumnProps = {
  _key: 'userReviews',
  theme: 'light',
  background: 'white',
  textColor: 'navy',
  alignment: 'center',
  eyebrow: { text: 'USER REVIEWS', color: 'red' },
  heading: { text: 'See what other operators have to say', level: 'h2' },
  body: storyParagraph(
    'Our third-party user reviews offer genuine insights, guiding you through the real experiences of ROLLER customers. Utilize the collective feedback to help guide your decision-making process.',
  ),
  bodySize: 'normal',
};

export const customerStoryIntroProps: StandaloneOneColumnProps = {
  _key: 'customerStory',
  theme: 'light',
  background: 'softBlue',
  textColor: 'navy',
  alignment: 'center',
  paddingBottom: 'none',
  eyebrow: { text: 'CUSTOMER STORY', color: 'red' },
  heading: { text: 'Grow your business with ROLLER', level: 'h2' },
  body: storyParagraph('ROLLER is the trusted partner for attractions venues around the world.'),
  bodySize: 'large',
};

export const leftIntroProps: StandaloneOneColumnProps = {
  ...userReviewsIntroProps,
  _key: 'left',
  alignment: 'left',
  buttons: [{ _key: 'b1', label: 'Read the reviews', style: 'transparentRedArrow', link: { href: '#' } }],
};

export const darkIntroProps: StandaloneOneColumnProps = {
  _key: 'dark',
  theme: 'dark',
  background: 'navy',
  textColor: 'white',
  alignment: 'center',
  eyebrow: { text: 'Designed to scale with your business', color: 'white' },
  heading: { text: 'Explore all ROLLER features', level: 'h2' },
  body: storyParagraph('Everything your venue needs to sell more, serve guests faster and save time.'),
  bodySize: 'large',
  buttons: [
    { _key: 'b1', label: 'Get started', style: 'red', link: { href: '/get-started' } },
    { _key: 'b2', label: 'See all features', style: 'white', link: { href: '/features' } },
  ],
};

export const softBlueButtonsProps: StandaloneOneColumnProps = {
  ...userReviewsIntroProps,
  _key: 'softBlueButtons',
  background: 'softBlue',
  buttons: [
    { _key: 'b1', label: 'Get started', style: 'red', link: { href: '/get-started' } },
    { _key: 'b2', label: 'Talk to sales', style: 'outlined', link: { href: '#' } },
  ],
};

export const videoButtonProps: StandaloneOneColumnProps = {
  ...userReviewsIntroProps,
  _key: 'video',
  eyebrow: { text: 'See ROLLER in action', color: 'gradient' },
  heading: { text: 'Watch a two-minute demo', level: 'h2' },
  buttons: [
    { _key: 'b1', label: 'Get started', style: 'red', link: { href: '/get-started' } },
    { _key: 'b2', label: 'Watch demo', style: 'outlined', action: 'wistia', wistiaId: 'fw30aqal7w' },
  ],
};

export const heroH1Props: StandaloneOneColumnProps = {
  _key: 'heroH1',
  theme: 'dark',
  background: 'darkBlue',
  textColor: 'white',
  alignment: 'center',
  heading: {
    text: 'Maximize Efficiency and Growth with an All-in-One Attraction Business Software',
    level: 'h1',
  },
  body: storyParagraph(
    'One platform for ticketing, point of sale, memberships and guest experience, built for attractions.',
  ),
  bodySize: 'large',
  buttons: [
    { _key: 'b1', label: 'Get started', style: 'red', link: { href: '/get-started' } },
    { _key: 'b2', label: 'Watch demo', style: 'white', action: 'wistia', wistiaId: 'fw30aqal7w' },
  ],
};

/**
 * Live roller.software/features hero: centred, navy gradient, H1, the live
 * intro at the extra large size, "Get started" (red) and "Watch demo" (white
 * pill, Wistia popover, live video id). Copy is the live text.
 */
export const featuresHeroProps: StandaloneOneColumnProps = {
  _key: 'featuresHero',
  theme: 'dark',
  background: 'navyGradient',
  textColor: 'white',
  alignment: 'center',
  heading: {
    text: 'Maximize Efficiency and Growth with an All-in-One Attraction Business Software',
    level: 'h1',
  },
  body: storyParagraph(
    "We're constantly making updates to ensure our product meets the evolving needs of your business and to help you improve operations, grow revenue, and delight your guests.",
  ),
  bodySize: 'xlarge',
  buttons: [
    { _key: 'b1', label: 'Get started', style: 'red', link: { href: '/get-started' } },
    { _key: 'b2', label: 'Watch demo', style: 'white', action: 'wistia', wistiaId: 'fw30aqal7w' },
  ],
};

export const backgroundImageProps: StandaloneOneColumnProps = {
  ...userReviewsIntroProps,
  _key: 'bgImage',
  background: 'lightBlue',
  backgroundImage: { asset: { url: storyImage.asset.url } },
  backgroundPosition: 'center',
  backgroundSize: 'cover',
};

/** Heading only: no eyebrow, body or buttons, so only the heading renders. */
export const headingOnlyProps: StandaloneOneColumnProps = {
  _key: 'headingOnly',
  heading: { text: 'Frequently asked questions', level: 'h3' },
  eyebrow: { text: '   ' },
  body: [],
  buttons: [{ _key: 'empty', label: '' }],
};

/** Long copy and a bulleted list, left and centred, to check wrapping and the list block. */
export const listProps: StandaloneOneColumnProps = {
  ...userReviewsIntroProps,
  _key: 'list',
  heading: { text: 'Key features include', level: 'h4' },
  body: [
    ...storyParagraph('Everything below is included on every plan, with no setup fees and no lock-in contracts.'),
    {
      _type: 'block',
      _key: 'l1',
      style: 'normal',
      listItem: 'bullet',
      level: 1,
      markDefs: [],
      children: [{ _type: 'span', _key: 'l1s', text: 'Unlimited digital waivers', marks: [] }],
    },
    {
      _type: 'block',
      _key: 'l2',
      style: 'normal',
      listItem: 'bullet',
      level: 1,
      markDefs: [{ _key: 'lnk', _type: 'link', href: '/features/digital-waiver-software' }],
      children: [{ _type: 'span', _key: 'l2s', text: 'Guest profiles synced to your CRM', marks: ['lnk'] }],
    },
  ],
};
