/**
 * Single source of truth for Picture Cards options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * Two large cards per row with a wide picture on top. Live sections:
 *   - /partner-program "Integration partner" / "Service partner" (offer).
 *   - /partners/qubicaamf "How the solution works" (feature).
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

/**
 * - offer: 16:9 picture, 32px extra-bold title, text, red button and a text
 *   link; 32px corners. Heading optional.
 * - feature: product picture at its own shape, 24px semibold title and text;
 *   24px corners, wider gaps, centred heading.
 */
export const PICTURE_CARDS_STYLES = [
  { title: 'Offer (bold title, button and link)', value: 'offer' },
  { title: 'Feature (product picture, centred heading)', value: 'feature' },
] as const;

/** Large: the opening section of a page (live /fr/commencer). */
export const PICTURE_CARDS_HEADING_SIZES = [
  { title: 'Normal (48px)', value: 'normal' },
  { title: 'Large (64px)', value: 'large' },
] as const;

/** H1 only when this block opens a page that has no other H1. */
export const PICTURE_CARDS_HEADING_LEVELS = [
  { title: 'H1 (page title, once per page)', value: 'h1' },
  { title: 'H2', value: 'h2' },
] as const;

export const PICTURE_CARDS_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

export const PICTURE_CARDS_LIMITS = {
  headingMax: 90,
  textRecommendedMax: 240,
  cardsMin: 2,
  cardsMax: 6,
  titleMax: 80,
  cardTextRecommendedMax: 240,
} as const;

export const PICTURE_CARDS_DEFAULTS = {
  style: 'offer',
  headingSize: 'normal',
  headingLevel: 'h2',
  paddingTop: 'default',
  paddingBottom: 'default',
} as const;

export type PictureCardsStyle = OptionValue<typeof PICTURE_CARDS_STYLES>;
export type PictureCardsHeadingSize = OptionValue<typeof PICTURE_CARDS_HEADING_SIZES>;
export type PictureCardsHeadingLevel = OptionValue<typeof PICTURE_CARDS_HEADING_LEVELS>;
export type PictureCardsPadding = StandaloneTwoColumnPadding;

export function resolvePictureCardsStyle(raw: string | null | undefined): PictureCardsStyle {
  return PICTURE_CARDS_STYLES.some((option) => option.value === raw)
    ? (raw as PictureCardsStyle)
    : PICTURE_CARDS_DEFAULTS.style;
}

export function resolvePictureCardsHeadingSize(raw: string | null | undefined): PictureCardsHeadingSize {
  return PICTURE_CARDS_HEADING_SIZES.some((option) => option.value === raw)
    ? (raw as PictureCardsHeadingSize)
    : PICTURE_CARDS_DEFAULTS.headingSize;
}

export function resolvePictureCardsHeadingLevel(raw: string | null | undefined): PictureCardsHeadingLevel {
  return PICTURE_CARDS_HEADING_LEVELS.some((option) => option.value === raw)
    ? (raw as PictureCardsHeadingLevel)
    : PICTURE_CARDS_DEFAULTS.headingLevel;
}

export const resolvePictureCardsPadding = resolveStandaloneTwoColumnPadding;
