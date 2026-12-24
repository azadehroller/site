import type { StandaloneOneColumnProps } from '@components/standaloneOneColumn/variants';
import { storyImage, storyParagraph } from '../standaloneTwoColumn/fixtures';
import awardBadges from './award-badges.png?url';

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

/*
 * E3 image and DQ-9 boxed card. The image is the shared placeholder; on the
 * live bowling page it is the ROLLER x QubicaAMF logo lockup (SVG, 488 x 40).
 */

/**
 * Live bowling QubicaAMF promo (static, no animated stream): a dark blue card
 * on light blue, logo lockup above an H2, the live text with its two links,
 * blue "Learn more" button. Copy is the live text.
 */
export const boxedPromoProps: StandaloneOneColumnProps = {
  _key: 'boxedPromo',
  theme: 'dark',
  background: 'darkBlue',
  textColor: 'white',
  alignment: 'center',
  boxed: 'lightBlue',
  image: {
    asset: { url: storyImage.asset.url, metadata: { dimensions: { width: 488, height: 40 } } },
    alt: 'ROLLER and QubicaAMF logos',
  },
  imagePosition: 'above',
  imageWidth: 'small',
  heading: { text: 'Unify the guest experience', level: 'h2' },
  body: [
    {
      _type: 'block',
      _key: 'p1',
      style: 'normal',
      markDefs: [
        { _key: 'partner', _type: 'link', href: '/partners/qubicaamf' },
        { _key: 'qubica', _type: 'link', href: 'https://www.qubicaamfbowling.com/', openInNewTab: true },
      ],
      children: [
        { _type: 'span', _key: 's1', text: 'ROLLER now ', marks: [] },
        { _type: 'span', _key: 's2', text: 'integrates', marks: ['partner'] },
        { _type: 'span', _key: 's3', text: ' with ', marks: [] },
        { _type: 'span', _key: 's4', text: "QubicaAMF's", marks: ['qubica'] },
        {
          _type: 'span',
          _key: 's5',
          text: " Conqueror X. One check-in activates the lane, and lane status updates in real time so you always know what's free.",
          marks: [],
        },
      ],
    },
  ],
  bodySize: 'large',
  buttons: [{ _key: 'b1', label: 'Learn more', style: 'blue', link: { href: '/partners/qubicaamf' } }],
};

/** Image below the text (a logo wall under an intro), full column width, before the button. */
export const imageBelowProps: StandaloneOneColumnProps = {
  ...userReviewsIntroProps,
  _key: 'imageBelow',
  background: 'softBlue',
  image: {
    asset: { url: storyImage.asset.url, metadata: { dimensions: { width: 1248, height: 400 } } },
    alt: 'Logos of 24 ROLLER customers',
  },
  imagePosition: 'below',
  imageWidth: 'full',
  buttons: [{ _key: 'b1', label: 'Read the reviews', style: 'transparentRedArrow', link: { href: '#' } }],
};

/** Left aligned, small image above (a partner logo on the start edge), no card. */
export const leftImageAboveProps: StandaloneOneColumnProps = {
  ...leftIntroProps,
  _key: 'leftImageAbove',
  image: {
    asset: { url: storyImage.asset.url, metadata: { dimensions: { width: 488, height: 40 } } },
    alt: 'ROLLER and QubicaAMF logos',
  },
  imagePosition: 'above',
  imageWidth: 'small',
};

/** Live /industries hero: H1 at the section size (48px, 28px on phones), text over the full column. */
export const industriesIndexHeroProps: StandaloneOneColumnProps = {
  _key: 'industriesIndexHero',
  theme: 'dark',
  background: 'darkBlue',
  textColor: 'white',
  alignment: 'center',
  heading: { text: 'Our business is built for your business', level: 'h1', size: 'section' },
  body: storyParagraph(
    'With over a decade of experience in the attractions industry, we understand the opportunities and challenges unique to your venue. We help the world’s leading attractions businesses boost revenue, save time and deliver unforgettable guest experiences.',
    'With ROLLER’s all-in-one platform, you can worry less about operations and spend more time connecting with guests.',
  ),
  bodySize: 'large',
  textWidth: 'wide',
  buttons: [{ _key: 'b1', label: 'Get started', style: 'blue', link: { href: '/get-started' } }],
  paddingBottom: 'small',
};

/** Live /industries logo wall: image only, light blue, no space above or below (E3). */
export const logoWallProps: StandaloneOneColumnProps = {
  _key: 'logoWall',
  theme: 'light',
  background: 'lightBlue',
  textColor: 'navy',
  alignment: 'center',
  image: {
    asset: {
      url: 'https://cdn.sanity.io/images/rh0t6x75/production/fb82edbc6aacc6ef70afc3f2661a8cf326766f83-2000x426.png',
      metadata: { dimensions: { width: 2000, height: 426 } },
    },
    alt: 'Customer logos: DEFY, American Dream, Altitude, Sky Zone, Jump In by AirHop, Chipmunks, Flip Out and Oakvale Wildlife Park',
  },
  imagePosition: 'below',
  imageWidth: 'full',
  paddingTop: 'none',
  paddingBottom: 'none',
};

/** Live /industries/family-entertainment-centers closing section: text, then the HubSpot form in two columns. */
export const formTwoColumnsProps: StandaloneOneColumnProps = {
  _key: 'formTwoColumns',
  theme: 'light',
  background: 'white',
  textColor: 'navy',
  alignment: 'left',
  heading: { text: 'Run your business all from one platform', level: 'h2' },
  body: storyParagraph(
    'Purpose-built for growing attractions businesses, ROLLER is a cloud-based solution that replaces multiple tools needed to operate effectively and deliver better guest experiences.',
  ),
  bodySize: 'normal',
  textWidth: 'wide',
  form: {
    name: 'Guides enquiry form',
    portalId: '3375779',
    formId: '6c317a40-231d-4117-a450-174892a5397a',
    region: 'na1',
  },
  formLayout: 'twoColumns',
};

/**
 * Live /solutions/enterprise "An established partner …": card with the image
 * beside the text. The two live award badges are one file (DQ-3). Background
 * pictures are live's HubSpot files until the pages are built in Sanity.
 */
export const partnerBandProps: StandaloneOneColumnProps = {
  _key: 'partnerBand',
  theme: 'dark',
  background: 'navy',
  textColor: 'white',
  boxed: 'white',
  surroundImage: {
    asset: { url: 'https://www.roller.software/hs-fs/hubfs/Vertical%20Widgets@1.5x.png?width=2000&height=320' },
  },
  backgroundImage: {
    asset: { url: 'https://3375779.fs1.hubspotusercontent-na1.net/hubfs/3375779/user-review-widget.png' },
  },
  heading: { text: 'An established partner with a bold outlook', level: 'h2', wrap: 'fill' },
  body: storyParagraph(
    'ROLLER has been helping venues like yours thrive since 2011. Our team is dedicated to seeing businesses realize their full potential and discover new ways of delighting guests while optimizing operations.',
  ),
  bodySize: 'normal',
  image: {
    asset: { url: awardBadges, metadata: { dimensions: { width: 323, height: 183 } } },
    alt: 'Great Place To Work Certified, May 2024 to May 2025, USA; Financial Review Fast Global list 2023',
  },
  imagePosition: 'beside',
};
