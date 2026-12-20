/**
 * Single source of truth for FAQ Block options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 * Theme, background and section spacing reuse the Standalone Two Column lists
 * so every new standalone block shares one constrained palette. Defaults match
 * the live roller.software/get-started FAQ section: light theme on light blue
 * (#F5F8FF, token --blue-99), normal space above and below, all items closed.
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  STANDALONE_TWO_COLUMN_SECTION_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_THEMES,
  defaultStandaloneTwoColumnBackground,
  isStandaloneTwoColumnDarkTheme,
  resolveStandaloneTwoColumnPadding,
  resolveStandaloneTwoColumnTheme,
  standaloneTwoColumnOptionsForTheme,
  toSanityList,
  type StandaloneTwoColumnPadding,
  type StandaloneTwoColumnSectionBackground,
  type StandaloneTwoColumnTheme,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const FAQ_BLOCK_THEMES = STANDALONE_TWO_COLUMN_THEMES;
/**
 * The two-column section list: white, light blue (#F5F8FF), navy, dark blue
 * and soft blue (#EBF2FE, `--blue-95`). Soft blue is the FAQ band on 18 of
 * the 24 live industry FAQs.
 */
export const FAQ_BLOCK_BACKGROUNDS = STANDALONE_TWO_COLUMN_SECTION_BACKGROUNDS;
export const FAQ_BLOCK_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/** Editor limits, shared by schema validation and the component. */
export const FAQ_BLOCK_LIMITS = {
  eyebrowMax: 60,
  headingMax: 120,
  itemsMin: 1,
  questionMax: 200,
} as const;

export const FAQ_BLOCK_DEFAULTS = {
  theme: 'light',
  background: 'lightBlue',
  paddingTop: 'default',
  paddingBottom: 'default',
  /** Live opens no item on load. */
  openFirst: false,
} as const;

export type FaqBlockTheme = StandaloneTwoColumnTheme;
export type FaqBlockBackground = StandaloneTwoColumnSectionBackground;
export type FaqBlockPadding = StandaloneTwoColumnPadding;

export const resolveFaqBlockTheme = resolveStandaloneTwoColumnTheme;
export const resolveFaqBlockPadding = resolveStandaloneTwoColumnPadding;
export const isFaqBlockDarkTheme = isStandaloneTwoColumnDarkTheme;

/**
 * Default background for a theme: the schema's initial value (light blue)
 * when it suits the theme, otherwise the shared theme default (navy for dark).
 */
export function defaultFaqBlockBackground(theme: FaqBlockTheme): FaqBlockBackground {
  const schemaDefault = FAQ_BLOCK_DEFAULTS.background;
  return standaloneTwoColumnOptionsForTheme(FAQ_BLOCK_BACKGROUNDS, theme).some(
    (option) => option.value === schemaDefault,
  )
    ? schemaDefault
    : defaultStandaloneTwoColumnBackground(theme);
}

/**
 * Background for the theme. Unset, unknown, or from the other theme: falls
 * back to the theme's default, which matches the schema's initial value.
 */
export function resolveFaqBlockBackground(
  raw: string | undefined,
  theme: FaqBlockTheme,
): FaqBlockBackground {
  const allowed = standaloneTwoColumnOptionsForTheme(FAQ_BLOCK_BACKGROUNDS, theme);
  return allowed.some((option) => option.value === raw)
    ? (raw as FaqBlockBackground)
    : defaultFaqBlockBackground(theme);
}
