/**
 * Single source of truth for Feature Industry Selector options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schemas
 * (block and the global Feature Industry List document).
 *
 * The block matches the live roller.software feature pages ("TAILORED FOR
 * YOUR INDUSTRY"): a rounded white-to-light-blue card on a decorative section
 * background (wave or polygon image), heading copy, then the industries as
 * icon + label links. Below 768px the links become a select and a "Discover"
 * button, as on live.
 *
 * Section spacing: the Standalone Two Column steps (default, small, none)
 * plus Medium (48px), so the block lines up with the other new blocks.
 * Live on most feature pages: 80px above, Medium below, plus the card's own
 * 24px bottom margin.
 */
import { STANDALONE_TWO_COLUMN_PADDINGS, toSanityList } from '../standaloneTwoColumn/options';

export { toSanityList };

export const FEATURE_INDUSTRY_SELECTOR_PADDINGS = [
  STANDALONE_TWO_COLUMN_PADDINGS[0],
  { title: 'Medium', value: 'medium' },
  ...STANDALONE_TWO_COLUMN_PADDINGS.slice(1),
] as const;

/**
 * Card style. Default: the module on most live feature pages. Compact: the
 * variant on packages, pricing-strategy and guest-tabs (an H3 module): a
 * smaller heading on phones (1.8rem at live's phone root) and no space
 * between the heading block and the industries.
 */
export const FEATURE_INDUSTRY_SELECTOR_CARD_STYLES = [
  { title: 'Default', value: 'default' },
  { title: 'Compact', value: 'compact' },
] as const;

export type FeatureIndustrySelectorCardStyle =
  (typeof FEATURE_INDUSTRY_SELECTOR_CARD_STYLES)[number]['value'];

export function resolveFeatureIndustrySelectorCardStyle(
  value: string | undefined | null,
): FeatureIndustrySelectorCardStyle {
  return value === 'compact' ? 'compact' : 'default';
}

/** Editor limits, shared by schema validation and the component. */
export const FEATURE_INDUSTRY_SELECTOR_LIMITS = {
  eyebrowMax: 60,
  headingMax: 90,
  /** Soft limit: longer text still renders. */
  textRecommendedMax: 200,
  pickerLabelMax: 40,
  buttonLabelMax: 20,
  industryLabelMax: 40,
  industriesMin: 1,
  /** Live lists hold 19 and 13; more than this stops reading as a picker. */
  industriesMax: 24,
} as const;

/** Live copy (identical on every feature page that has the block). */
export const FEATURE_INDUSTRY_SELECTOR_DEFAULTS = {
  eyebrow: 'TAILORED FOR YOUR INDUSTRY',
  heading: 'Find the solution that works for your venue',
  text: 'Select your industry and discover how ROLLER can help your business grow.',
  pickerLabel: 'Select your industry',
  buttonLabel: 'Discover',
  paddingTop: 'default',
  paddingBottom: 'default',
  cardStyle: 'default',
} as const;

/**
 * The two global lists, created with fixed document ids so pages and the
 * Studio structure can point at them. More lists can be added in Studio.
 */
export const FEATURE_INDUSTRY_LIST_IDS = {
  full: 'featureIndustryListFull',
  short: 'featureIndustryListShort',
} as const;

export type FeatureIndustrySelectorPadding = (typeof FEATURE_INDUSTRY_SELECTOR_PADDINGS)[number]['value'];

export function resolveFeatureIndustrySelectorPadding(
  value: string | undefined | null,
): FeatureIndustrySelectorPadding {
  return FEATURE_INDUSTRY_SELECTOR_PADDINGS.some((option) => option.value === value)
    ? (value as FeatureIndustrySelectorPadding)
    : 'default';
}
