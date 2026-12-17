/**
 * Single source of truth for Stats Row Block options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 * Theme and section spacing reuse the Standalone Two Column lists so every
 * new standalone block shares one constrained palette.
 *
 * Backgrounds add one option to the shared list: soft blue (#EBF2FE, token
 * `--blue-95`), the background of the live roller.software/get-started stats
 * row (page inline style `.dnd_area-row-2-background-layers`). Defaults match
 * that section: light theme, soft blue, normal space above and below, no
 * space above on phones.
 */
import {
  STANDALONE_TWO_COLUMN_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_PADDINGS,
  STANDALONE_TWO_COLUMN_THEMES,
  defaultStandaloneTwoColumnBackground,
  isStandaloneTwoColumnDarkTheme,
  resolveStandaloneTwoColumnPadding,
  resolveStandaloneTwoColumnTheme,
  standaloneTwoColumnOptionsForTheme,
  toSanityList,
  type StandaloneTwoColumnPadding,
  type StandaloneTwoColumnTheme,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const STATS_ROW_THEMES = STANDALONE_TWO_COLUMN_THEMES;
export const STATS_ROW_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/** Shared section backgrounds plus soft blue. `theme` filters the Studio list. */
export const STATS_ROW_BACKGROUNDS = [
  ...STANDALONE_TWO_COLUMN_BACKGROUNDS,
  { title: 'Soft blue', value: 'softBlue', theme: 'light' },
] as const;

/** Editor limits, shared by schema validation and the component. */
export const STATS_ROW_LIMITS = {
  itemsMin: 2,
  /** Live has 4. From 1032px the stats sit in one non-wrapping row; more than
      4 overflow the 1312px container with live-sized (64px) figures. */
  itemsMax: 4,
  /** Typed figure, e.g. "1.5x larger" or "-40%". */
  numberMax: 20,
  labelMax: 60,
} as const;

export const STATS_ROW_DEFAULTS = {
  theme: 'light',
  background: 'softBlue',
  paddingTop: 'default',
  paddingBottom: 'default',
  /** Live removes the top padding of this row below 768px. */
  noSpaceAboveOnPhones: true,
} as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export type StatsRowTheme = StandaloneTwoColumnTheme;
export type StatsRowBackground = OptionValue<typeof STATS_ROW_BACKGROUNDS>;
export type StatsRowPadding = StandaloneTwoColumnPadding;

export const resolveStatsRowTheme = resolveStandaloneTwoColumnTheme;
export const resolveStatsRowPadding = resolveStandaloneTwoColumnPadding;
export const isStatsRowDarkTheme = isStandaloneTwoColumnDarkTheme;

/**
 * Default background for a theme: the schema's initial value (soft blue)
 * when it suits the theme, otherwise the shared theme default (navy for dark).
 */
export function defaultStatsRowBackground(theme: StatsRowTheme): StatsRowBackground {
  const schemaDefault = STATS_ROW_DEFAULTS.background;
  return standaloneTwoColumnOptionsForTheme(STATS_ROW_BACKGROUNDS, theme).some(
    (option) => option.value === schemaDefault,
  )
    ? schemaDefault
    : defaultStandaloneTwoColumnBackground(theme);
}

/**
 * Background for the theme. Unset, unknown, or from the other theme: falls
 * back to the theme's default, which matches the schema's initial value.
 */
export function resolveStatsRowBackground(
  raw: string | undefined,
  theme: StatsRowTheme,
): StatsRowBackground {
  const allowed = standaloneTwoColumnOptionsForTheme(STATS_ROW_BACKGROUNDS, theme);
  return allowed.some((option) => option.value === raw)
    ? (raw as StatsRowBackground)
    : defaultStatsRowBackground(theme);
}
