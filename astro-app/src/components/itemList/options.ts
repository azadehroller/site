/**
 * Single source of truth for Item List options.
 *
 * A heading with a short list of items, in the four shapes of the live
 * partner pages and the one of the live professional services pages. The layout sets everything else, so editors pick a shape
 * and never colours or sizes:
 *   - icons: icon and label in two columns ("How we grow together").
 *   - tiers: title and text rows with rules, white on a dark background
 *     image ("Perks at every level").
 *   - split: heading and text on the left half, items with an arrow link on
 *     the right ("Explore the ROLLER partnerships community").
 *   - media: heading, text, icon rows and a link beside an image
 *     ("API documentation").
 *   - columns: centred heading and text, icon columns and a red button on
 *     soft blue ("Why ROLLER Professional Services?").
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export const ITEM_LIST_LAYOUTS = [
  { title: 'Icons in two columns', value: 'icons' },
  { title: 'Tiers on a dark background', value: 'tiers' },
  { title: 'Split: heading left, items right', value: 'split' },
  { title: 'Icon rows beside an image', value: 'media' },
  { title: 'Icon columns under a centred heading', value: 'columns' },
] as const;

export const ITEM_LIST_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

export const ITEM_LIST_LIMITS = {
  eyebrowMax: 60,
  headingMax: 90,
  textRecommendedMax: 300,
  itemsMin: 2,
  itemsMax: 8,
  itemTitleMax: 60,
  itemTextRecommendedMax: 260,
} as const;

export const ITEM_LIST_DEFAULTS = {
  layout: 'icons',
  paddingTop: 'default',
  paddingBottom: 'default',
} as const;

export type ItemListLayout = OptionValue<typeof ITEM_LIST_LAYOUTS>;
export type ItemListPadding = StandaloneTwoColumnPadding;

export function resolveItemListLayout(raw: string | null | undefined): ItemListLayout {
  return ITEM_LIST_LAYOUTS.some((option) => option.value === raw)
    ? (raw as ItemListLayout)
    : ITEM_LIST_DEFAULTS.layout;
}

export const resolveItemListPadding = resolveStandaloneTwoColumnPadding;
