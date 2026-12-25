import type { Meta, StoryObj } from 'astrobook';
import BenefitListBlock from '@components/BenefitListBlock.astro';
import { storyImage } from './standaloneTwoColumn/fixtures';
import { adventureParksBenefitListProps, adventureParksBenefits, supportGridProps } from './benefitList/fixtures';

const meta: Meta<typeof BenefitListBlock> = {
  title: 'Benefit List',
  component: BenefitListBlock,
};

export default meta;
type Story = StoryObj<typeof BenefitListBlock>;

/**
 * Live /industries/adventure-parks-software "Discover the benefits …": H2
 * (two thirds wide from 768px), four benefits in a 2 x 2 grid with the
 * image in the third column, soft blue. Below 768px the benefits stack and
 * the image is hidden (as live). Icons are decorative (empty alt); each
 * link is described by its benefit title.
 */
export const AdventureParks: Story = {
  args: adventureParksBenefitListProps,
};

/** Live /industries/laser-tag-software: an intro paragraph under the heading. */
export const WithIntro: Story = {
  args: {
    ...adventureParksBenefitListProps,
    _key: 'withIntro',
    heading: 'Discover the advantages of a modern laser tag management platform',
    intro:
      'Laser tag software helps venues manage bookings, session scheduling, waivers, POS and guest operations in one connected system.',
  },
};

/** Image in the first column (the only other image placement). */
export const ImageLeft: Story = {
  args: { ...adventureParksBenefitListProps, _key: 'imageLeft', imageSide: 'left' },
};

/**
 * Three benefits: the 2 x 2 grid leaves the last cell empty; the image still
 * spans the grid. Allowed, but the Studio warns: live always shows four, and
 * with two the image is cut to one row's height.
 */
export const ThreeBenefits: Story = {
  args: {
    ...adventureParksBenefitListProps,
    _key: 'threeBenefits',
    items: adventureParksBenefits.slice(0, 3),
  },
};

/**
 * H3 level with an eyebrow, on light blue: the look stays the same, the
 * benefit titles become H4 (for a block under another section heading).
 */
export const H3WithEyebrow: Story = {
  args: {
    ...adventureParksBenefitListProps,
    _key: 'h3Eyebrow',
    eyebrow: 'WHY ROLLER',
    headingLevel: 'h3',
    background: 'lightBlue',
  },
};

/**
 * Missing optional fields: no icons (no empty tiles, titles stay level), one
 * benefit without a link, and no image (the benefits share one row).
 * Icons are all or none: the Studio blocks publishing a mix, which would
 * set the titles in a row at different heights.
 */
export const MissingOptionalFields: Story = {
  args: {
    ...adventureParksBenefitListProps,
    _key: 'missingFields',
    image: null,
    items: adventureParksBenefits.map((item, index) =>
      index === 1 ? { ...item, icon: null, linkLabel: undefined, linkHref: undefined } : { ...item, icon: null },
    ),
  },
};

/** German-length copy: heading, titles, text and link labels wrap; the image follows the grid height. */
export const LongCopy: Story = {
  args: {
    ...adventureParksBenefitListProps,
    _key: 'longCopy',
    heading: 'Entdecken Sie die Vorteile einer modernen All-in-one-Verwaltungssoftware für Abenteuerparks',
    items: adventureParksBenefits.map((item) => ({
      ...item,
      title: `${item.title} – für Gäste und Mitarbeitende gleichermaßen`,
      text: `${item.text} ${item.text}`,
      linkLabel: 'Überzeugen Sie sich selbst',
    })),
  },
};

/** At least 536px tall from 768px (live industry sub-pages); short texts spread over it. */
export const TallImage: Story = {
  args: {
    ...adventureParksBenefitListProps,
    _key: 'tallImage',
    imageHeight: 'tall',
    items: adventureParksBenefits.map((item) => ({ ...item, text: 'One short sentence.' })),
  },
};

/** Live /solutions "We're invested in your success": no image, four across, navy gradient, bright blue tiles. */
export const SupportGridDark: Story = {
  args: supportGridProps,
};

/** Navy gradient with an image, links and an eyebrow: white text, links and focus rings. */
export const DarkWithImageAndLinks: Story = {
  args: { ...adventureParksBenefitListProps, _key: 'darkImage', eyebrow: 'Why ROLLER', background: 'navyGradient' },
};

/** No image, three benefits: three equal columns, no empty place. */
export const NoImageThreeBenefits: Story = {
  args: { ...supportGridProps, _key: 'supportThree', items: supportGridProps.items?.slice(0, 3) },
};

/** Live /2027-benchmark-report "What you'll learn": centred, with a button and a picture along the bottom. */
export const Centered: Story = {
  args: {
    ...supportGridProps,
    _key: 'centered',
    design: 'centered',
    background: 'darkBlueGlow',
    eyebrow: 'Inside the report',
    heading: 'What you’ll learn',
    intro: undefined,
    items: supportGridProps.items?.slice(0, 3),
    button: { label: 'Download the report', href: '#form' },
    bandImage: storyImage,
  },
};
