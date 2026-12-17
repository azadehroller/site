/**
 * Single source of truth for Global Stats options.
 *
 * The Astro component, Storybook stories, and the Sanity schema all read
 * these lists. The words and figures live once in the Global Stats document;
 * a page block only picks the language and which of the two designs shows
 * them. Both designs read the same data.
 */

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
