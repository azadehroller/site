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
 * The same live module is the feature picker on the industry pages
 * ("Explore all of ROLLER's features"): larger 64px icons in tighter tiles,
 * a closing "See all features" link under the list, a flat light blue band,
 * and below 768px only that closing link (the list is hidden). That is the
 * "Feature links" card style plus the light blue background; the closing
 * link belongs to the list document, so one edit updates every page.
 *
 * On the industries index (/industries) the module is a dark blue card with
 * the heading beside the links from 1024px and an illustration under the
 * text: the "Dark card" style, its side graphic and the Index list (icons
 * drawn for dark backgrounds).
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
 * between the heading block and the industries. Feature links: the module
 * on the live industry pages (an H3 module too): the smaller phone heading,
 * the default spacing, 64px icons in 96px tiles (16px padding) and, below
 * 768px, only the list's closing link (the links are hidden). A list
 * without a closing link keeps the select on phones, so phones always have
 * a way on. Dark card: the module on the live industries index, white on
 * dark blue (`--blue-10`), the heading on 4 of 12 columns beside the links from
 * 1024px, with an optional side graphic under the text.
 */
export const FEATURE_INDUSTRY_SELECTOR_CARD_STYLES = [
  { title: 'Default', value: 'default' },
  { title: 'Compact', value: 'compact' },
  { title: 'Feature links (industry pages)', value: 'featureLinks' },
  { title: 'Dark card (industries index)', value: 'dark' },
] as const;

export type FeatureIndustrySelectorCardStyle =
  (typeof FEATURE_INDUSTRY_SELECTOR_CARD_STYLES)[number]['value'];

/**
 * Section colour behind the card. White on the feature pages (often with a
 * decorative background image, which sits on top of the colour); light blue
 * (`--blue-99`, #F5F8FF) on most industry pages; soft blue (`--blue-95`,
 * #EBF2FE) on the industry pages that run the band in that tint (live
 * amusement-and-theme-parks and water-parks), the same soft blue as the FAQ
 * and two-column blocks.
 */
export const FEATURE_INDUSTRY_SELECTOR_BACKGROUNDS = [
  { title: 'White', value: 'white' },
  { title: 'Light blue (#F5F8FF)', value: 'lightBlue' },
  { title: 'Soft blue (#EBF2FE)', value: 'softBlue' },
] as const;

export type FeatureIndustrySelectorBackground = (typeof FEATURE_INDUSTRY_SELECTOR_BACKGROUNDS)[number]['value'];

/** Unset or unknown values fall back to the schema default (white). */
export function resolveFeatureIndustrySelectorBackground(
  value: string | undefined | null,
): FeatureIndustrySelectorBackground {
  return FEATURE_INDUSTRY_SELECTOR_BACKGROUNDS.some((option) => option.value === value)
    ? (value as FeatureIndustrySelectorBackground)
    : FEATURE_INDUSTRY_SELECTOR_DEFAULTS.background;
}

export function resolveFeatureIndustrySelectorCardStyle(
  value: string | undefined | null,
): FeatureIndustrySelectorCardStyle {
  return FEATURE_INDUSTRY_SELECTOR_CARD_STYLES.some((option) => option.value === value)
    ? (value as FeatureIndustrySelectorCardStyle)
    : 'default';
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
  /** Closing link label, e.g. "See all features". */
  closingLinkLabelMax: 30,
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
  background: 'white',
} as const;

/**
 * The global lists, created with fixed document ids so pages and the
 * Studio structure can point at them. More lists can be added in Studio.
 */
export const FEATURE_INDUSTRY_LIST_IDS = {
  full: 'featureIndustryListFull',
  short: 'featureIndustryListShort',
  /** The 16 feature links on the industry pages (with "See all features"). */
  featureLinks: 'featureIndustryListFeatureLinks',
  /** The 19 industries of the /industries index, with icons for dark backgrounds. */
  index: 'featureIndustryListIndex',
} as const;

/**
 * Phone select label for the Feature links list. The block's default
 * ("Select your industry") names the wrong thing for a list of features, so
 * the component uses this instead when that list still has the default
 * label, and the Studio warns the editor to reword it.
 */
export const FEATURE_LINKS_PICKER_LABEL = 'Select a feature';

/**
 * True when a document id or reference (`_ref`) is the Feature links list,
 * published, draft (`drafts.`) or release version (`versions.<id>.`).
 */
export function isFeatureLinksList(id: string | undefined | null): boolean {
  return isFeatureIndustryList(id, 'featureLinks');
}

/** True for the Index list, whose icons are drawn for the dark card. */
export function isIndexIndustryList(id: string | undefined | null): boolean {
  return isFeatureIndustryList(id, 'index');
}

function isFeatureIndustryList(
  id: string | undefined | null,
  list: keyof typeof FEATURE_INDUSTRY_LIST_IDS,
): boolean {
  if (!id) return false;
  return id.replace(/^(drafts\.|versions\.[^.]+\.)/, '') === FEATURE_INDUSTRY_LIST_IDS[list];
}

export type FeatureIndustrySelectorPadding = (typeof FEATURE_INDUSTRY_SELECTOR_PADDINGS)[number]['value'];

export function resolveFeatureIndustrySelectorPadding(
  value: string | undefined | null,
): FeatureIndustrySelectorPadding {
  return FEATURE_INDUSTRY_SELECTOR_PADDINGS.some((option) => option.value === value)
    ? (value as FeatureIndustrySelectorPadding)
    : 'default';
}
