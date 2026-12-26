import type { Meta, StoryObj } from 'astrobook';
import StandaloneTwoColumnBlock from '@components/StandaloneTwoColumnBlock.astro';
import {
  baseStandaloneTwoColumnProps,
  homepageFeatureRows,
  homepageHeroProps,
  homepageLaunchRowProps,
  portraitQuoteProps,
  storyImage,
  storyLogo,
  storyParagraph,
} from './standaloneTwoColumn/fixtures';

const meta: Meta<typeof StandaloneTwoColumnBlock> = {
  title: 'Standalone Two Column Block',
  component: StandaloneTwoColumnBlock,
};

export default meta;
type Story = StoryObj<typeof StandaloneTwoColumnBlock>;

export const Default: Story = {
  args: baseStandaloneTwoColumnProps,
};

export const MediaLeft: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    mediaSide: 'left',
    mediaOnTopMobile: true,
    heading: { text: 'Intelligence built for attractions', size: 'normal' },
  },
};

export const WithQuote: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    quote: {
      quoteText:
        'We are making money while we sleep! We get an extra $600–$700 per day from online bookings.',
      quoterName: 'Jessica McDonald',
      quoterPosition: 'Owner & Operator, Lollipops Playland Penrith',
      quoterLogo: storyLogo,
    },
  },
};

export const WithContentStat: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    heading: { text: 'Tempor lorem pharetra velit interdum purus', size: 'normal' },
    stat: { number: '$2B', label: 'processed in guest spend', placement: 'content' },
    buttons: [
      { label: 'Get started', style: 'red', link: { href: '#' } },
      { label: 'Watch a demo', style: 'outlined', link: { href: '#' } },
    ],
  },
};

export const WithMediaStat: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    stat: { number: '50%', label: 'increase in basket size', placement: 'mediaOverlay' },
  },
};

export const TwoButtons: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    heading: { text: 'Never miss a guest inquiry or booking opportunity', size: 'normal' },
    buttons: [
      { label: 'Join the waitlist', style: 'red', link: { href: '#' } },
      { label: 'Watch a demo', style: 'outlined', link: { href: '#' } },
    ],
  },
};

export const LightBlueBackground: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    background: 'lightBlue',
    heading: { text: 'Create incentives that encourage repeat visits', size: 'normal' },
  },
};

export const NavyBackground: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    theme: 'dark',
    background: 'navy',
    textColor: 'white',
    eyebrow: { text: 'Always-on guest service', color: 'white' },
    buttons: [{ label: 'Request a demo', style: 'outlined', link: { href: '#' } }],
  },
};

export const DarkThemeLightBlueText: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    theme: 'dark',
    background: 'darkBlue',
    textColor: 'lightBlue',
    eyebrow: { text: 'Always-on guest service', color: 'lightBlue' },
    heading: { text: 'Dark theme with light colour options', size: 'normal' },
    buttons: [{ label: 'Request a demo', style: 'outlined', link: { href: '#' } }],
  },
};

export const BiggerLeft: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    layout: 'biggerLeft',
    rowMode: 'single',
    mediaSide: 'right',
    eyebrow: { text: 'Make the most of ROLLER', color: 'red' },
    heading: { text: 'Accelerate your success', size: 'normal' },
    body: storyParagraph(
      'ROLLER’s professional services team is here to help you during every step of your journey with us.',
      'Whether you’re new to ROLLER or an existing customer looking to refresh your strategy, we’re here to partner with you.',
    ),
    buttons: [{ label: 'Request more information', style: 'red', link: { href: '#' } }],
  },
};

export const ColumnLoop: Story = {
  args: {
    background: 'white',
    layout: 'biggerLeft',
    rowMode: 'loop',
    columnLoop: [
      {
        heading: 'Obsess over customer success',
        body: 'We put the customer first in everything we do. To truly align with our customers, we listen intently, we empathise deeply, and we go above and beyond for them.',
        image: storyImage,
      },
      {
        heading: 'Keep it real',
        body: 'We are genuine. We are open. We call it how it is, no sugar coating. We are candid with each other, at all times.',
        image: storyLogo,
      },
      {
        heading: 'Make it happen',
        body: 'We are energetic, focused, and results driven, in pursuit of achieving greatness.',
        image: storyImage,
      },
    ],
  },
};

/* ─── Live homepage sections ─────────────────────────────────────────────── */

/** Hero: H1 styled at the normal (H2) size, white secondary button, no bottom padding. */
export const HomepageHero: Story = {
  args: homepageHeroProps,
};

export const HomepageLaunchRow: Story = {
  args: homepageLaunchRowProps,
};

/** Stat with bold label and regular suffix, plus quote signature with logo. */
export const HomepageFeatureOnlineBooking: Story = {
  args: homepageFeatureRows[0],
};

export const HomepageFeaturePointOfSale: Story = {
  args: homepageFeatureRows[1],
};

export const HomepageFeatureMultiVenue: Story = {
  args: homepageFeatureRows[2],
};

export const WithMobileImage: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    heading: { text: 'Different image below 768px', size: 'normal' },
    image: storyImage,
    mobileImage: { asset: { url: '/images/family-fun.png' } },
  },
};

/**
 * Live /industries/zoos-management-software hero: heading size "Title" on
 * the H1 (48px on a 60px line from 768px, 40px on a 50px line on phones),
 * text first on phones.
 */
export const IndustryHeroTitle: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    layout: 'biggerLeft',
    mediaSide: 'right',
    mediaOnTopMobile: false,
    paddingBottom: 'small',
    eyebrow: { text: 'Aquarium & zoo management software', color: 'red' },
    heading: {
      text: 'Make your park wildly successful with aquarium and zoo software',
      size: 'title',
      level: 'h1',
    },
    buttons: [{ label: 'Get a demo', style: 'red', link: { href: '#' } }],
  },
};

/**
 * Live zoos case study: "Hide media on phones" on. Below 768px only the
 * text shows; from 768px the photo is back in its column.
 */
export const HideMediaOnPhones: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    background: 'lightBlue',
    mediaSide: 'right',
    mediaOnTopMobile: false,
    hideMediaOnPhones: true,
    eyebrow: { text: 'Case study', color: 'red' },
    heading: { text: 'Photo hidden below 768px', size: 'normal' },
    quote: {
      quoteText: 'ROLLER has made it easier for us to manage our visitors and grow repeat visits.',
      quoterName: 'Park manager',
      bold: true,
    },
    buttons: [{ label: 'Read the full story', style: 'red', link: { href: '#' } }],
  },
};

/**
 * Live industry sub-page customer story: large quote, heading lines that fill
 * the width, and badges set on this block instead of the global set.
 */
export const CustomerStoryPageBadges: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    background: 'lightBlue',
    layout: 'biggerLeft',
    mediaSide: 'right',
    mediaOnTopMobile: true,
    heading: { text: 'Booking birthday parties online with ROLLER is a seamless process', wrap: 'fill' },
    quote: {
      quoteText: 'This shift has made capacity management a breeze and freed up venue staff to spend more time on guests.',
      quoterName: 'Brian Link',
      quoterPosition: 'Co-Founder and Managing Partner',
      bold: true,
      size: 'large',
    },
    buttons: [{ label: 'Check out the customer story', style: 'red', link: { href: '#' } }],
    reviewBadges: {
      label: 'Check out our consistently high industry ratings:',
      customBadges: [
        { _key: 'one', alt: 'First review site rating', href: 'https://example.com/one', image: storyLogo },
        { _key: 'two', alt: 'Second review site rating', image: storyLogo },
      ],
    },
  },
};

/** Quote logo kept beside the name on phones; red arrow before the button text; image stops at 640px. */
export const LogoBesideLeadingArrow: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    layout: 'widerMedia',
    imageWidth: 'medium',
    quote: {
      quoteText: 'No one else in the market provides all the facilities that ROLLER does!',
      quoterName: 'Anson Li',
      quoterPosition: 'Founder and Owner, Jago Town',
      quoterLogo: storyLogo,
      logoBeside: true,
    },
    buttons: [{ label: 'Read the full story', style: 'transparentRedArrowLeading', link: { href: '#' } }],
  },
};

/**
 * Live /industries (E1): no media, 40px heading on the left and the quote in
 * the other column, with a 72px round portrait and a blue line. One column
 * below 768px.
 */
export const PortraitQuoteInOtherColumn: Story = {
  args: portraitQuoteProps,
};

/** Portrait quote under the text of a normal row with an image (red line). */
export const PortraitQuoteUnderText: Story = {
  args: {
    ...baseStandaloneTwoColumnProps,
    quote: { ...portraitQuoteProps.quote, placement: 'content', lineColor: 'red', size: 'normal', bold: false },
  },
};

/** Live /guest-experience: pale blue behind dark text. */
export const PaleBlueBackground: Story = {
  args: { ...baseStandaloneTwoColumnProps, background: 'paleBlue' },
};

/** Live /guest-experience: brand purple behind white text. */
export const PurpleBackground: Story = {
  args: { ...baseStandaloneTwoColumnProps, theme: 'dark', background: 'purple' },
};
