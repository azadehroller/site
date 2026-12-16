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
 * Section spacing reuses the Standalone Two Column steps (default, small,
 * none) so the block lines up with the other new blocks. Default 80px above
 * and below is live's (inline row CSS on /features/ai-assistant).
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const FEATURE_INDUSTRY_SELECTOR_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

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
} as const;

/**
 * The two global lists, created with fixed document ids so pages and the
 * Studio structure can point at them. More lists can be added in Studio.
 */
export const FEATURE_INDUSTRY_LIST_IDS = {
  full: 'featureIndustryListFull',
  short: 'featureIndustryListShort',
} as const;

export type FeatureIndustrySelectorPadding = StandaloneTwoColumnPadding;

export const resolveFeatureIndustrySelectorPadding = resolveStandaloneTwoColumnPadding;
