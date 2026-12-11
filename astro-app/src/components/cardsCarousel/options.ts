/**
 * Single source of truth for Cards Carousel options.
 *
 * The Astro component, Storybook stories, and the Sanity schema all read
 * these lists. Theme, background, text colour, eyebrow colour and section
 * spacing reuse the Standalone Two Column lists on purpose: homepage sections
 * share one constrained palette and one set of spacing steps, and the Studio
 * theme-aware inputs work for both blocks.
 */
import {
  STANDALONE_TWO_COLUMN_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_EYEBROW_COLORS,
  STANDALONE_TWO_COLUMN_PADDINGS,
  STANDALONE_TWO_COLUMN_TEXT_COLORS,
  STANDALONE_TWO_COLUMN_THEMES,
  isStandaloneTwoColumnDarkTheme,
  resolveStandaloneTwoColumnBackground,
  resolveStandaloneTwoColumnEyebrowColor,
  resolveStandaloneTwoColumnPadding,
  resolveStandaloneTwoColumnTextColor,
  resolveStandaloneTwoColumnTheme,
  toSanityList,
  type StandaloneTwoColumnBackground,
  type StandaloneTwoColumnEyebrowColor,
  type StandaloneTwoColumnPadding,
  type StandaloneTwoColumnTextColor,
  type StandaloneTwoColumnTheme,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const CARDS_CAROUSEL_THEMES = STANDALONE_TWO_COLUMN_THEMES;
export const CARDS_CAROUSEL_BACKGROUNDS = STANDALONE_TWO_COLUMN_BACKGROUNDS;
export const CARDS_CAROUSEL_TEXT_COLORS = STANDALONE_TWO_COLUMN_TEXT_COLORS;
export const CARDS_CAROUSEL_EYEBROW_COLORS = STANDALONE_TWO_COLUMN_EYEBROW_COLORS;
export const CARDS_CAROUSEL_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/**
 * Outline level of the section heading. No H1: this block never opens the
 * page. Card titles sit one level below the section heading.
 */
export const CARDS_CAROUSEL_HEADING_LEVELS = [
  { title: 'H2', value: 'h2' },
  { title: 'H3', value: 'h3' },
] as const;

/** Editor limits, shared by schema validation and the component. */
export const CARDS_CAROUSEL_LIMITS = {
  minCards: 2,
  maxCards: 6,
  /** Cards per row on desktop. Fewer cards use fewer, wider columns. */
  maxColumns: 3,
  titleMax: 80,
  /** Soft limit: longer text still renders, but the card gets tall. */
  textRecommendedMax: 160,
  linkLabelMax: 30,
} as const;

export const CARDS_CAROUSEL_DEFAULTS = {
  theme: 'dark',
  background: 'navy',
  textColor: 'white',
  eyebrowColor: 'white',
  padding: 'default',
  headingLevel: 'h2',
  linkLabel: 'Learn more',
} as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export type CardsCarouselTheme = StandaloneTwoColumnTheme;
export type CardsCarouselBackground = StandaloneTwoColumnBackground;
export type CardsCarouselTextColor = StandaloneTwoColumnTextColor;
export type CardsCarouselEyebrowColor = StandaloneTwoColumnEyebrowColor;
export type CardsCarouselPadding = StandaloneTwoColumnPadding;
export type CardsCarouselHeadingLevel = OptionValue<typeof CARDS_CAROUSEL_HEADING_LEVELS>;
export type CardsCarouselCardTitleLevel = 'h2' | 'h3' | 'h4';

export const resolveCardsCarouselTheme = resolveStandaloneTwoColumnTheme;
export const resolveCardsCarouselBackground = resolveStandaloneTwoColumnBackground;
export const resolveCardsCarouselTextColor = resolveStandaloneTwoColumnTextColor;
export const resolveCardsCarouselEyebrowColor = resolveStandaloneTwoColumnEyebrowColor;
export const resolveCardsCarouselPadding = resolveStandaloneTwoColumnPadding;
export const isCardsCarouselDarkTheme = isStandaloneTwoColumnDarkTheme;

export function resolveCardsCarouselHeadingLevel(
  raw: string | undefined,
): CardsCarouselHeadingLevel {
  return CARDS_CAROUSEL_HEADING_LEVELS.some((option) => option.value === raw)
    ? (raw as CardsCarouselHeadingLevel)
    : CARDS_CAROUSEL_DEFAULTS.headingLevel;
}

/**
 * Card titles nest under the section heading. Without a section heading they
 * become H2s so the outline never skips a level after the hero H1.
 */
export function resolveCardsCarouselCardTitleLevel(
  sectionLevel: CardsCarouselHeadingLevel,
  hasSectionHeading: boolean,
): CardsCarouselCardTitleLevel {
  if (!hasSectionHeading) return 'h2';
  return sectionLevel === 'h3' ? 'h4' : 'h3';
}

export function cardsCarouselColumns(cardCount: number): number {
  return Math.max(1, Math.min(cardCount, CARDS_CAROUSEL_LIMITS.maxColumns));
}
