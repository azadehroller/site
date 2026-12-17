/**
 * Single source of truth for Feature Categories options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * The Features index section "Explore all ROLLER features" (live
 * roller.software/features, HubSpot heading-composition + five
 * features-detail modules): an optional eyebrow and an H2, then one white
 * rounded card per group. Each group has an eyebrow, an H3, a sentence and
 * feature cards (icon, title, text, "Read more about …" link).
 *
 * Two group layouts, both on live:
 *   - stacked: heading above, cards in 1 / 2 / 4 columns (live
 *     content_layout "default": Increase revenue, Serve your guests,
 *     Attract new guests, Save time).
 *   - beside: heading on the left, cards on the right from 1024px (live
 *     content_layout "two_column": AI for attractions).
 *
 * On phones a group can hide its cards behind a red "Show more" pill (native
 * <details>, no JavaScript).
 *
 * Section spacing reuses the Standalone Two Column steps (default 80px,
 * small 40px, none) so the block lines up with the rows around it.
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export const FEATURE_CATEGORIES_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/** Where a group's heading sits relative to its cards. */
export const FEATURE_CATEGORIES_GROUP_LAYOUTS = [
  { title: 'Heading above the cards (4 per row)', value: 'stacked' },
  { title: 'Heading beside the cards', value: 'beside' },
] as const;

/**
 * Section backgrounds.
 * - whiteToBlue: live row "dnd_area-row-1": white fading to a faint blue
 *   wash (token --gradient-white-to-blue-wash).
 */
export const FEATURE_CATEGORIES_BACKGROUNDS = [
  { title: 'White to faint blue (live)', value: 'whiteToBlue' },
  { title: 'White', value: 'white' },
  { title: 'Light blue (#F5F8FF)', value: 'lightBlue' },
  { title: 'Soft blue (#EBF2FE)', value: 'softBlue' },
] as const;

/** Editor limits, shared by schema validation and the component. */
export const FEATURE_CATEGORIES_LIMITS = {
  eyebrowMax: 60,
  headingMax: 90,
  groupsMin: 1,
  groupsMax: 8,
  groupEyebrowMax: 60,
  groupHeadingMax: 90,
  /** Soft limit: live's longest group sentence is about 125 characters. */
  groupTextRecommendedMax: 200,
  cardsMin: 1,
  /** Live's biggest group has 11 cards (four rows of four at most). */
  cardsMax: 16,
  cardTitleMax: 60,
  /** Soft limit: live's longest card text is about 110 characters. */
  cardTextRecommendedMax: 160,
  linkLabelMax: 60,
  anchorIdMax: 40,
} as const;

/** Anchor IDs: lowercase letters, numbers and single hyphens, starting with a letter. */
export const FEATURE_CATEGORIES_ANCHOR_PATTERN = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;

/** Icon box on live: 64 x 64 (img width/height and the inline SVGs). */
export const FEATURE_CATEGORIES_ICON_SIZE = 64;

/**
 * Toggle labels on phones (live "Show more", "Show less"). Fixed, not
 * edited per page: block text is not localised for now.
 */
export const FEATURE_CATEGORIES_TOGGLE_LABELS = {
  more: 'Show more',
  less: 'Show less',
} as const;

export const FEATURE_CATEGORIES_DEFAULTS = {
  background: 'whiteToBlue',
  groupLayout: 'stacked',
  collapseOnPhones: true,
  paddingTop: 'default',
  paddingBottom: 'default',
} as const;

export type FeatureCategoriesGroupLayout = OptionValue<typeof FEATURE_CATEGORIES_GROUP_LAYOUTS>;
export type FeatureCategoriesBackground = OptionValue<typeof FEATURE_CATEGORIES_BACKGROUNDS>;
export type FeatureCategoriesPadding = StandaloneTwoColumnPadding;

function resolveOption<T extends readonly { value: string }[]>(
  list: T,
  value: string | null | undefined,
  fallback: OptionValue<T>,
): OptionValue<T> {
  return list.some((option) => option.value === value) ? (value as OptionValue<T>) : fallback;
}

export const resolveFeatureCategoriesGroupLayout = (
  value: string | null | undefined,
): FeatureCategoriesGroupLayout =>
  resolveOption(FEATURE_CATEGORIES_GROUP_LAYOUTS, value, FEATURE_CATEGORIES_DEFAULTS.groupLayout);

export const resolveFeatureCategoriesBackground = (
  value: string | null | undefined,
): FeatureCategoriesBackground =>
  resolveOption(FEATURE_CATEGORIES_BACKGROUNDS, value, FEATURE_CATEGORIES_DEFAULTS.background);

export const resolveFeatureCategoriesPadding = resolveStandaloneTwoColumnPadding;

/** A valid anchor ID, or undefined (an invalid one is dropped, not rendered). */
export function resolveFeatureCategoriesAnchorId(value: string | null | undefined): string | undefined {
  const raw = value?.trim();
  return raw && raw.length <= FEATURE_CATEGORIES_LIMITS.anchorIdMax && FEATURE_CATEGORIES_ANCHOR_PATTERN.test(raw)
    ? raw
    : undefined;
}
