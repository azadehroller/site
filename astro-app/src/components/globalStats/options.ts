/**
 * Single source of truth for Global Stats options.
 *
 * The Astro component, Storybook stories, and the Sanity schema all read
 * these lists. The words and figures live once in the Global Stats document;
 * a page block only picks the language and which of the two designs shows
 * them. Both designs read the same data.
 */

import { STANDALONE_TWO_COLUMN_PADDINGS } from '../standaloneTwoColumn/options';

export const GLOBAL_STATS_DESIGNS = [
  {
    title: 'Map (navy)',
    value: 'map',
    description: 'Navy band with the world map. White text, no icons.',
  },
  {
    title: 'Card with icons',
    value: 'card',
    description:
      'White rounded card on light blue: copy panel on the left, stats with icons on the right (live homepage).',
  },
  {
    title: 'Card with icons (feature pages)',
    value: 'cardFeature',
    description:
      'The same card as on the live feature pages: soft blue band with no space above, the card edge to edge on phones with smaller captions.',
  },
  {
    title: 'Card with icons (industry sub-pages)',
    value: 'cardIndustry',
    description:
      'The same card on white with 80px above and 48px below, inset on phones. Takes an optional decorative background image.',
  },
] as const;

export type GlobalStatsDesign = (typeof GLOBAL_STATS_DESIGNS)[number]['value'];

/** Existing blocks have no design stored, so they keep the map design. */
export const GLOBAL_STATS_DEFAULT_DESIGN: GlobalStatsDesign = 'map';

function isGlobalStatsDesign(value: unknown): value is GlobalStatsDesign {
  return GLOBAL_STATS_DESIGNS.some((design) => design.value === value);
}

export function resolveGlobalStatsDesign(value: string | undefined | null): GlobalStatsDesign {
  return isGlobalStatsDesign(value) ? value : GLOBAL_STATS_DEFAULT_DESIGN;
}

/** Colour behind the industry sub-page card (live partner pages use all three). Unset is white. */
export const GLOBAL_STATS_BACKGROUNDS = [
  { title: 'White', value: 'white' },
  { title: 'Light blue (#F5F8FF)', value: 'lightBlue' },
  { title: 'Soft blue (#EBF2FE)', value: 'softBlue' },
] as const;

export type GlobalStatsBackground = (typeof GLOBAL_STATS_BACKGROUNDS)[number]['value'];

export function resolveGlobalStatsBackground(value: string | undefined | null): GlobalStatsBackground {
  return GLOBAL_STATS_BACKGROUNDS.find((option) => option.value === value)?.value ?? 'white';
}

/**
 * Optional space above, card designs only: the shared padding steps
 * (Default 80px, 48px on phones; Small 40px; None). Unset keeps the design's
 * own space: 24px for the homepage card, none for the feature-page card, the
 * default step for the industry sub-page card.
 */
export const GLOBAL_STATS_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

export type GlobalStatsPadding = (typeof GLOBAL_STATS_PADDINGS)[number]['value'];

/** Undefined when unset or unknown, so existing blocks keep the design's own space. */
export function resolveGlobalStatsPadding(
  value: string | undefined | null,
): GlobalStatsPadding | undefined {
  return GLOBAL_STATS_PADDINGS.find((option) => option.value === value)?.value;
}

export function isGlobalStatsCardDesign(design: GlobalStatsDesign): boolean {
  return design !== 'map';
}
