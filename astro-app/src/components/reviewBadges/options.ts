/**
 * Single source of truth for Review Badges options.
 *
 * The Astro component, Storybook stories, and the Sanity schema all read
 * these lists. Theme, background, text colour, eyebrow colour and section
 * spacing reuse the Standalone Two Column lists (same constrained palette and
 * spacing steps as the other homepage sections, and the Studio theme-aware
 * inputs work as-is). Backgrounds include soft blue (#EBF2FE), as on the
 * live features index.
 *
 * Badges come from a global Review Badges document (`reviewBadgesGlobal`):
 * self-hosted images with links, edited once for every page. No third-party
 * embed scripts or image requests.
 */
import {
  STANDALONE_TWO_COLUMN_SECTION_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_EYEBROW_COLORS,
  STANDALONE_TWO_COLUMN_PADDINGS,
  STANDALONE_TWO_COLUMN_TEXT_COLORS,
  STANDALONE_TWO_COLUMN_THEMES,
  isStandaloneTwoColumnDarkTheme,
  resolveStandaloneTwoColumnSectionBackground,
  resolveStandaloneTwoColumnEyebrowColor,
  resolveStandaloneTwoColumnPadding,
  resolveStandaloneTwoColumnTextColor,
  resolveStandaloneTwoColumnTheme,
  toSanityList,
  type StandaloneTwoColumnSectionBackground,
  type StandaloneTwoColumnEyebrowColor,
  type StandaloneTwoColumnPadding,
  type StandaloneTwoColumnTextColor,
  type StandaloneTwoColumnTheme,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const REVIEW_BADGES_THEMES = STANDALONE_TWO_COLUMN_THEMES;
export const REVIEW_BADGES_BACKGROUNDS = STANDALONE_TWO_COLUMN_SECTION_BACKGROUNDS;
export const REVIEW_BADGES_TEXT_COLORS = STANDALONE_TWO_COLUMN_TEXT_COLORS;
export const REVIEW_BADGES_EYEBROW_COLORS = STANDALONE_TWO_COLUMN_EYEBROW_COLORS;
export const REVIEW_BADGES_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/** Outline level of the heading. No H1: review badges never open the page. */
export const REVIEW_BADGES_HEADING_LEVELS = [
  { title: 'H2', value: 'h2' },
  { title: 'H3', value: 'h3' },
] as const;

export const REVIEW_BADGES_ALIGNMENTS = [
  { title: 'Centre', value: 'center' },
  { title: 'Left', value: 'left' },
] as const;

/** Card: rounded panel with a soft shadow (live homepage). Plain: no panel. */
export const REVIEW_BADGES_LAYOUTS = [
  { title: 'Card', value: 'card' },
  { title: 'Plain', value: 'plain' },
] as const;

/** Editor limits, shared by schema validation and the component. */
export const REVIEW_BADGES_LIMITS = {
  minBadges: 1,
  maxBadges: 8,
  headingMax: 90,
  /** Soft limit: longer text still renders. */
  textRecommendedMax: 280,
  altMax: 120,
} as const;

export const REVIEW_BADGES_DEFAULTS = {
  theme: 'light',
  background: 'lightBlue',
  textColor: 'navy',
  eyebrowColor: 'red',
  padding: 'default',
  headingLevel: 'h2',
  alignment: 'center',
  layout: 'card',
  /** Review sites open in a new tab so visitors keep their place on ours. */
  openInNewTab: true,
} as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export type ReviewBadgesTheme = StandaloneTwoColumnTheme;
export type ReviewBadgesBackground = StandaloneTwoColumnSectionBackground;
export type ReviewBadgesTextColor = StandaloneTwoColumnTextColor;
export type ReviewBadgesEyebrowColor = StandaloneTwoColumnEyebrowColor;
export type ReviewBadgesPadding = StandaloneTwoColumnPadding;
export type ReviewBadgesHeadingLevel = OptionValue<typeof REVIEW_BADGES_HEADING_LEVELS>;
export type ReviewBadgesAlignment = OptionValue<typeof REVIEW_BADGES_ALIGNMENTS>;
export type ReviewBadgesLayout = OptionValue<typeof REVIEW_BADGES_LAYOUTS>;

function resolveOption<T extends readonly { value: string }[]>(
  options: T,
  raw: string | undefined,
  fallback: T[number]['value'],
): T[number]['value'] {
  return options.some((option) => option.value === raw) ? (raw as T[number]['value']) : fallback;
}

export const resolveReviewBadgesTheme = resolveStandaloneTwoColumnTheme;
export const resolveReviewBadgesBackground = resolveStandaloneTwoColumnSectionBackground;
export const resolveReviewBadgesTextColor = resolveStandaloneTwoColumnTextColor;
export const resolveReviewBadgesEyebrowColor = resolveStandaloneTwoColumnEyebrowColor;
export const resolveReviewBadgesPadding = resolveStandaloneTwoColumnPadding;
export const isReviewBadgesDarkTheme = isStandaloneTwoColumnDarkTheme;

export function resolveReviewBadgesHeadingLevel(raw: string | undefined): ReviewBadgesHeadingLevel {
  return resolveOption(REVIEW_BADGES_HEADING_LEVELS, raw, REVIEW_BADGES_DEFAULTS.headingLevel);
}

export function resolveReviewBadgesAlignment(raw: string | undefined): ReviewBadgesAlignment {
  return resolveOption(REVIEW_BADGES_ALIGNMENTS, raw, REVIEW_BADGES_DEFAULTS.alignment);
}

export function resolveReviewBadgesLayout(raw: string | undefined): ReviewBadgesLayout {
  return resolveOption(REVIEW_BADGES_LAYOUTS, raw, REVIEW_BADGES_DEFAULTS.layout);
}
