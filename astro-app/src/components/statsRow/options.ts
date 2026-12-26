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
 *
 * The live /solutions pages add three backgrounds for the row under the hero
 * (pale blue, blue, blue to red) and a second layout, "Stacked, right half":
 * the big figures over the globe picture.
 */
import {
  STANDALONE_TWO_COLUMN_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_DEFAULTS,
  STANDALONE_TWO_COLUMN_PADDINGS,
  STANDALONE_TWO_COLUMN_THEMES,
  defaultStandaloneTwoColumnBackground,
  isStandaloneTwoColumnDarkTheme,
  resolveStandaloneTwoColumnPadding,
  standaloneTwoColumnOptionsForTheme,
  toSanityList,
  type StandaloneTwoColumnPadding,
  type StandaloneTwoColumnTheme,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const STATS_ROW_THEMES = STANDALONE_TWO_COLUMN_THEMES;
export const STATS_ROW_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/**
 * Shared section backgrounds plus soft blue and the three live /solutions
 * rows: pale blue (grow-your-business), blue (multi-venue) and blue to red
 * (enterprise). `theme` filters the Studio list.
 */
export const STATS_ROW_BACKGROUNDS = [
  ...STANDALONE_TWO_COLUMN_BACKGROUNDS,
  { title: 'Soft blue', value: 'softBlue', theme: 'light' },
  { title: 'Pale blue (#CEDFFD)', value: 'paleBlue', theme: 'light' },
  { title: 'White to soft blue to white', value: 'softBlueFade', theme: 'light' },
  { title: 'Bright blue (#0960F6)', value: 'brightBlue', theme: 'dark' },
  { title: 'Blue to red gradient', value: 'blueToRed', theme: 'dark' },
] as const;

/**
 * - row: one row on wide screens, centred (live Get Started and the row under
 *   the /solutions heroes).
 * - stackedRight: a list with thin rules in the right half from 768px, full
 *   width on phones, left aligned (live /solutions "$5B transactions").
 */
export const STATS_ROW_LAYOUTS = [
  { title: 'Side by side', value: 'row' },
  { title: 'Stacked, right half', value: 'stackedRight' },
] as const;

/** Side by side layout only. Compact: no rules on wide screens (live /fr/commencer). */
export const STATS_ROW_FIGURE_SIZES = [
  { title: 'Large (64px, lines between)', value: 'large' },
  { title: 'Compact (48px)', value: 'compact' },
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
  headingMax: 90,
} as const;

export const STATS_ROW_DEFAULTS = {
  layout: 'row',
  figureSize: 'large',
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
export type StatsRowLayout = OptionValue<typeof STATS_ROW_LAYOUTS>;
export type StatsRowFigureSize = OptionValue<typeof STATS_ROW_FIGURE_SIZES>;
export type StatsRowPadding = StandaloneTwoColumnPadding;

export const resolveStatsRowPadding = resolveStandaloneTwoColumnPadding;
export const isStatsRowDarkTheme = isStandaloneTwoColumnDarkTheme;

/** Unset or unknown theme: taken from the background, otherwise the shared default. */
export function resolveStatsRowTheme(
  rawTheme: string | undefined,
  rawBackground?: string,
): StatsRowTheme {
  const theme = STATS_ROW_THEMES.find((option) => option.value === rawTheme)?.value;
  const background = STATS_ROW_BACKGROUNDS.find((option) => option.value === rawBackground);
  return theme ?? background?.theme ?? STANDALONE_TWO_COLUMN_DEFAULTS.theme;
}

export function resolveStatsRowLayout(raw: string | undefined): StatsRowLayout {
  return (
    STATS_ROW_LAYOUTS.find((option) => option.value === raw)?.value ?? STATS_ROW_DEFAULTS.layout
  );
}

export function resolveStatsRowFigureSize(raw: string | undefined): StatsRowFigureSize {
  return (
    STATS_ROW_FIGURE_SIZES.find((option) => option.value === raw)?.value ??
    STATS_ROW_DEFAULTS.figureSize
  );
}

/** The background image belongs to the stacked layout on a dark theme (white labels). */
export function statsRowAllowsBackgroundImage(layout: StatsRowLayout, theme: StatsRowTheme): boolean {
  return layout === 'stackedRight' && theme === 'dark';
}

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
