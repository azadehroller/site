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

export const PICTURE_CARDS_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

export const PICTURE_CARDS_LIMITS = {
  headingMax: 90,
  textRecommendedMax: 240,
  cardsMin: 2,
  cardsMax: 6,
  titleMax: 60,
  cardTextRecommendedMax: 240,
} as const;

export const PICTURE_CARDS_DEFAULTS = {
  style: 'offer',
  paddingTop: 'default',
  paddingBottom: 'default',
} as const;

export type PictureCardsStyle = OptionValue<typeof PICTURE_CARDS_STYLES>;
export type PictureCardsPadding = StandaloneTwoColumnPadding;

export function resolvePictureCardsStyle(raw: string | null | undefined): PictureCardsStyle {
  return PICTURE_CARDS_STYLES.some((option) => option.value === raw)
    ? (raw as PictureCardsStyle)
    : PICTURE_CARDS_DEFAULTS.style;
}

export const resolvePictureCardsPadding = resolveStandaloneTwoColumnPadding;
