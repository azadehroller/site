/**
 * Single source of truth for Benefit List options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * The live roller.software "results-list" module (industry pages
 * "Discover the benefits of …", also /solutions, partners and about 53
 * pages site-wide): an optional eyebrow and a heading (two thirds wide from
 * 768px), an optional intro, then 2 to 4 benefits in a 2 x 2 grid beside one rounded image in
 * the third column. Each benefit: a 48px icon tile (#CEDFFD), an extra-bold
 * title, a sentence or two and one link with a red arrow circle. Below 768px
 * the benefits stack and the image is hidden, as on live. Without an image
 * the benefits run across the full width, up to 4 in a row (live /solutions
 * "We're invested in your success").
 *
 * Every visual choice is a constrained option: no colour, size or free
 * spacing fields. Section spacing reuses the Standalone Two Column steps.
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export const BENEFIT_LIST_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/**
 * Section backgrounds. Live: soft blue (#EBF2FE, `--blue-95`) on the
 * industry pages; the museums page's #E5EFFF snaps to it (DQ-7). The navy
 * gradient (live /solutions pages) also sets white text and links, a light
 * blue eyebrow and bright blue icon tiles, so no pair can fail contrast.
 */
export const BENEFIT_LIST_BACKGROUNDS = [
  { title: 'Soft blue (#EBF2FE)', value: 'softBlue' },
  { title: 'Light blue (#F5F8FF)', value: 'lightBlue' },
  { title: 'White', value: 'white' },
  { title: 'Navy gradient (white text)', value: 'navyGradient' },
  { title: 'Dark blue with a blue glow at the bottom (white text)', value: 'darkBlueGlow' },
] as const;

const BENEFIT_LIST_DARK_BACKGROUNDS: readonly string[] = ['navyGradient', 'darkBlueGlow'];

/**
 * Layout of the block. Unset is the usual list. Centred is the "What you'll
 * learn" section of live /2027-benchmark-report: one row of plain 40px icons
 * and centred text with thin lines between, an optional button and an
 * optional picture along the bottom edge. It has no image column or links.
 */
export const BENEFIT_LIST_DESIGNS = [
  { title: 'List (default)', value: 'list' },
  { title: 'Centred columns with lines between', value: 'centered' },
] as const;

/**
 * Heading level. H2 for a page section (default); H3 when the block sits
 * under another section's heading. Benefit titles are one level below.
 * No H1: the page hero owns it.
 */
export const BENEFIT_LIST_HEADING_LEVELS = [
  { title: 'H2', value: 'h2' },
  { title: 'H3', value: 'h3' },
] as const;

/** Which column the image takes on wide screens. Live: right. */
export const BENEFIT_LIST_IMAGE_SIDES = [
  { title: 'Right', value: 'right' },
  { title: 'Left', value: 'left' },
] as const;

/**
 * Height of the benefits and image from 768px. Content follows the text;
 * Tall is at least 536px (live industry sub-pages: 528 to 542px), with the
 * benefit rows spread over it.
 */
export const BENEFIT_LIST_IMAGE_HEIGHTS = [
  { title: 'Follows the text', value: 'content' },
  { title: 'Tall (at least 536px)', value: 'tall' },
] as const;

/** Editor limits, shared by schema validation and the component. */
export const BENEFIT_LIST_LIMITS = {
  eyebrowMax: 60,
  /** Live's longest benefits heading is about 95 characters. */
  headingMax: 120,
  /** Soft limit: live's one intro (laser tag) is 125 characters. */
  introRecommendedMax: 240,
  itemsMin: 2,
  /** Live always has 4: a 2 x 2 grid beside the image, or one row without it. */
  itemsMax: 4,
  /** Live titles reach about 60 characters. */
  itemTitleMax: 80,
  /** Soft limit: live's longest benefit text is about 290 characters. */
  itemTextRecommendedMax: 320,
  /** Live link labels reach 48 characters (climbing: "How Rockstar Climbing personalized their service"). */
  linkLabelMax: 60,
} as const;

/** Icon tile on live: 48 x 48, the 64-unit SVG scaled to fill it. */
export const BENEFIT_LIST_ICON_SIZE = 48;

/**
 * The image cell is tall: about 3:4 at 1440px (416 x 542), down to about
 * 1:4 at 768px (the benefits stack higher than the column is wide). The CDN
 * serves a 3:4 portrait crop around the editor's hotspot, so a landscape
 * upload is not stretched; object-fit: cover trims what is left. Schema
 * warns when an upload is wider than 3:4.
 */
export const BENEFIT_LIST_IMAGE_RATIO = { width: 3, height: 4 } as const;

/**
 * srcset widths of the 3:4 crop. Cover fills the cell by height below
 * 1440px, so the image is drawn wider than its column: 416px at 1440px,
 * about half the viewport from 1024px and up to 640px on tablets
 * (BENEFIT_LIST_IMAGE_SIZES); candidates go to 2x of that.
 */
export const BENEFIT_LIST_IMAGE_WIDTHS = [416, 640, 832, 1248] as const;

/** `sizes` for the image (see BENEFIT_LIST_IMAGE_WIDTHS). */
export const BENEFIT_LIST_IMAGE_SIZES = '(min-width: 1440px) 416px, (min-width: 1024px) 50vw, 640px';

export const BENEFIT_LIST_DEFAULTS = {
  headingLevel: 'h2',
  imageSide: 'right',
  background: 'softBlue',
  paddingTop: 'default',
  paddingBottom: 'default',
  imageHeight: 'content',
  design: 'list',
} as const;

export type BenefitListDesign = OptionValue<typeof BENEFIT_LIST_DESIGNS>;
export type BenefitListBackground = OptionValue<typeof BENEFIT_LIST_BACKGROUNDS>;
export type BenefitListHeadingLevel = OptionValue<typeof BENEFIT_LIST_HEADING_LEVELS>;
export type BenefitListImageSide = OptionValue<typeof BENEFIT_LIST_IMAGE_SIDES>;
export type BenefitListImageHeight = OptionValue<typeof BENEFIT_LIST_IMAGE_HEIGHTS>;
export type BenefitListPadding = StandaloneTwoColumnPadding;

function resolveOption<T extends readonly { value: string }[]>(
  list: T,
  value: string | null | undefined,
  fallback: OptionValue<T>,
): OptionValue<T> {
  return list.some((option) => option.value === value) ? (value as OptionValue<T>) : fallback;
}

export const resolveBenefitListBackground = (value: string | null | undefined): BenefitListBackground =>
  resolveOption(BENEFIT_LIST_BACKGROUNDS, value, BENEFIT_LIST_DEFAULTS.background);

export const resolveBenefitListDesign = (value: string | null | undefined): BenefitListDesign =>
  resolveOption(BENEFIT_LIST_DESIGNS, value, BENEFIT_LIST_DEFAULTS.design);

export const isBenefitListDarkBackground = (background: BenefitListBackground): boolean =>
  BENEFIT_LIST_DARK_BACKGROUNDS.includes(background);

export const resolveBenefitListHeadingLevel = (value: string | null | undefined): BenefitListHeadingLevel =>
  resolveOption(BENEFIT_LIST_HEADING_LEVELS, value, BENEFIT_LIST_DEFAULTS.headingLevel);

export const resolveBenefitListImageSide = (value: string | null | undefined): BenefitListImageSide =>
  resolveOption(BENEFIT_LIST_IMAGE_SIDES, value, BENEFIT_LIST_DEFAULTS.imageSide);

export const resolveBenefitListImageHeight = (value: string | null | undefined): BenefitListImageHeight =>
  resolveOption(BENEFIT_LIST_IMAGE_HEIGHTS, value, BENEFIT_LIST_DEFAULTS.imageHeight);

export const resolveBenefitListPadding = resolveStandaloneTwoColumnPadding;
