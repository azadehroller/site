/**
 * Single source of truth for Comparison List options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * The block matches live roller.software/features/payment-processing-software
 * "HOW WE COMPARE" (comparison-table module): a centred eyebrow, H2 and
 * text, then two columns side by side. The ROLLER column has a blue heading
 * bar (#074DC5) and a green check per item; the "Other Platforms" column a
 * dark navy bar (#011332) and a red cross per item. Rows alternate light
 * blue and white, and from 720px item N of each column shares a row height
 * (subgrid) so pairs line up. Below 720px the columns stack.
 *
 * Feature pages only. Section spacing reuses the Standalone Two Column steps.
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export const COMPARISON_LIST_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/** Section backgrounds. Live: #F5F8FF (--blue-99). */
export const COMPARISON_LIST_BACKGROUNDS = [
  { title: 'Light blue (#F5F8FF)', value: 'lightBlue' },
  { title: 'Soft blue (#EBF2FE)', value: 'softBlue' },
  { title: 'White', value: 'white' },
] as const;

/**
 * Width of the eyebrow, H2 and text above the table. Full: the whole 1312px
 * column (live feature pages and most industry pages). Narrow: two thirds
 * of it, centred, from 720px (live heading composition `md:w-8/12`, e.g.
 * /industries/playground-software), so a long heading wraps as on live.
 * Phones always use the full width.
 */
export const COMPARISON_LIST_HEADER_WIDTHS = [
  { title: 'Full', value: 'full' },
  { title: 'Narrow (two thirds, centred)', value: 'narrow' },
] as const;

/** Editor limits, shared by schema validation and the component. */
export const COMPARISON_LIST_LIMITS = {
  eyebrowMax: 60,
  headingMax: 90,
  /** Soft limit: longer text still renders. */
  textRecommendedMax: 300,
  /** Live industry pages reach 40 ("ROLLER's Amusement & Theme Park Software"). */
  columnHeadingMax: 40,
  itemsMin: 1,
  /** Live has 8 per column. */
  itemsMax: 12,
  /** Soft limit: live's longest item is about 105 characters. */
  itemRecommendedMax: 140,
} as const;

/** Live copy for the eyebrow and column headings, used as Studio initial values. */
export const COMPARISON_LIST_DEFAULTS = {
  eyebrow: 'HOW WE COMPARE',
  rollerHeading: 'ROLLER',
  othersHeading: 'Other Platforms',
  background: 'lightBlue',
  headerWidth: 'full',
  paddingTop: 'default',
  paddingBottom: 'default',
} as const;

export type ComparisonListBackground = OptionValue<typeof COMPARISON_LIST_BACKGROUNDS>;
export type ComparisonListPadding = StandaloneTwoColumnPadding;
export type ComparisonListHeaderWidth = OptionValue<typeof COMPARISON_LIST_HEADER_WIDTHS>;

export const resolveComparisonListBackground = (
  value: string | null | undefined,
): ComparisonListBackground =>
  COMPARISON_LIST_BACKGROUNDS.some((option) => option.value === value)
    ? (value as ComparisonListBackground)
    : COMPARISON_LIST_DEFAULTS.background;

export const resolveComparisonListPadding = resolveStandaloneTwoColumnPadding;

export const resolveComparisonListHeaderWidth = (
  value: string | null | undefined,
): ComparisonListHeaderWidth =>
  COMPARISON_LIST_HEADER_WIDTHS.some((option) => option.value === value)
    ? (value as ComparisonListHeaderWidth)
    : COMPARISON_LIST_DEFAULTS.headerWidth;
