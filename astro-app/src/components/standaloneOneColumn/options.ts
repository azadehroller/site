/**
 * Single source of truth for Standalone One Column Block options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * One column of copy (eyebrow, heading, body, buttons), no media: the live
 * heading-composition section intro (BLK-02, left or centred), e.g. the
 * features index "USER REVIEWS / See what other operators have to say".
 *
 * Everything except alignment, heading level, the navy gradient background
 * and the extra large paragraph size reuses the Standalone Two Column lists
 * and resolvers, so theme, the other backgrounds (incl. soft blue), text and
 * eyebrow colours, spacing and button styles stay identical. There is no
 * heading size option: the look follows the level (H1 hero size, otherwise
 * the section heading size).
 * The two additions exist for text-only heroes (live /features hero) and are
 * kept out of the shared lists so the two-column block does not change.
 */
import {
  defaultStandaloneTwoColumnBackground,
  standaloneTwoColumnOptionsForTheme,
  STANDALONE_TWO_COLUMN_BACKGROUND_POSITIONS,
  STANDALONE_TWO_COLUMN_BACKGROUND_SIZES,
  STANDALONE_TWO_COLUMN_BODY_SIZES,
  STANDALONE_TWO_COLUMN_BUTTON_ACTIONS,
  STANDALONE_TWO_COLUMN_BUTTON_STYLES,
  STANDALONE_TWO_COLUMN_DEFAULTS,
  STANDALONE_TWO_COLUMN_EYEBROW_COLORS,
  STANDALONE_TWO_COLUMN_HEADING_LEVELS,
  STANDALONE_TWO_COLUMN_PADDINGS,
  STANDALONE_TWO_COLUMN_SECTION_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_TEXT_COLORS,
  STANDALONE_TWO_COLUMN_THEMES,
  toSanityList,
  type StandaloneTwoColumnTheme,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const STANDALONE_ONE_COLUMN_THEMES = STANDALONE_TWO_COLUMN_THEMES;

/**
 * The two-column section backgrounds plus a navy gradient (dark theme): the
 * live text-only hero (navy fading to a deeper navy at the bottom, e.g.
 * roller.software/features). Token `--gradient-hero-navy` (colors.css), the
 * same token the `.bg-hero` utility uses.
 */
export const STANDALONE_ONE_COLUMN_BACKGROUNDS = [
  ...STANDALONE_TWO_COLUMN_SECTION_BACKGROUNDS,
  { title: 'Navy gradient (hero)', value: 'navyGradient', theme: 'dark' },
] as const;

export const STANDALONE_ONE_COLUMN_BACKGROUND_POSITIONS = STANDALONE_TWO_COLUMN_BACKGROUND_POSITIONS;
export const STANDALONE_ONE_COLUMN_BACKGROUND_SIZES = STANDALONE_TWO_COLUMN_BACKGROUND_SIZES;
export const STANDALONE_ONE_COLUMN_TEXT_COLORS = STANDALONE_TWO_COLUMN_TEXT_COLORS;
export const STANDALONE_ONE_COLUMN_EYEBROW_COLORS = STANDALONE_TWO_COLUMN_EYEBROW_COLORS;

/**
 * The two-column paragraph sizes plus "Extra large": the live hero intro
 * (24px, 21.3px on phones), e.g. the roller.software/features hero.
 */
export const STANDALONE_ONE_COLUMN_BODY_SIZES = [
  ...STANDALONE_TWO_COLUMN_BODY_SIZES,
  { title: 'Extra large (hero intro)', value: 'xlarge' },
] as const;

export const STANDALONE_ONE_COLUMN_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;
export const STANDALONE_ONE_COLUMN_BUTTON_STYLES = STANDALONE_TWO_COLUMN_BUTTON_STYLES;
export const STANDALONE_ONE_COLUMN_BUTTON_ACTIONS = STANDALONE_TWO_COLUMN_BUTTON_ACTIONS;

/** Centred is the live default for heading-composition section intros. */
export const STANDALONE_ONE_COLUMN_ALIGNMENTS = [
  { title: 'Centred', value: 'center' },
  { title: 'Left aligned', value: 'left' },
] as const;

/**
 * Outline level, separate from the visual size. The two-column levels plus
 * H4, for an intro nested under an H3 section.
 */
export const STANDALONE_ONE_COLUMN_HEADING_LEVELS = [
  ...STANDALONE_TWO_COLUMN_HEADING_LEVELS,
  { title: 'H4', value: 'h4' },
] as const;

export const STANDALONE_ONE_COLUMN_DEFAULTS = {
  theme: STANDALONE_TWO_COLUMN_DEFAULTS.theme,
  background: STANDALONE_TWO_COLUMN_DEFAULTS.background,
  textColor: STANDALONE_TWO_COLUMN_DEFAULTS.textColor,
  alignment: 'center',
  headingLevel: STANDALONE_TWO_COLUMN_DEFAULTS.headingLevel,
  padding: STANDALONE_TWO_COLUMN_DEFAULTS.padding,
  bodySize: STANDALONE_TWO_COLUMN_DEFAULTS.bodySize,
  eyebrowColor: STANDALONE_TWO_COLUMN_DEFAULTS.eyebrowColor,
  buttonStyle: STANDALONE_TWO_COLUMN_DEFAULTS.buttonStyle,
  buttonAction: STANDALONE_TWO_COLUMN_DEFAULTS.buttonAction,
  backgroundPosition: STANDALONE_TWO_COLUMN_DEFAULTS.backgroundPosition,
  backgroundSize: STANDALONE_TWO_COLUMN_DEFAULTS.backgroundSize,
} as const;

/** Editor limits, shared by schema validation and the component. */
export const STANDALONE_ONE_COLUMN_LIMITS = {
  buttonsMax: 2,
  /** Same cap as the FAQ block eyebrow. */
  eyebrowMax: 60,
} as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export type StandaloneOneColumnAlignment = OptionValue<typeof STANDALONE_ONE_COLUMN_ALIGNMENTS>;
export type StandaloneOneColumnHeadingLevel = OptionValue<typeof STANDALONE_ONE_COLUMN_HEADING_LEVELS>;
export type StandaloneOneColumnBackground = OptionValue<typeof STANDALONE_ONE_COLUMN_BACKGROUNDS>;
export type StandaloneOneColumnBodySize = OptionValue<typeof STANDALONE_ONE_COLUMN_BODY_SIZES>;

/**
 * Theme as stored; when missing, a dark background (incl. the navy gradient)
 * implies the dark theme. Same rule as the two-column block.
 */
export function resolveStandaloneOneColumnTheme(
  rawTheme: string | undefined,
  rawBackground?: string,
): StandaloneTwoColumnTheme {
  if (STANDALONE_ONE_COLUMN_THEMES.some((option) => option.value === rawTheme)) {
    return rawTheme as StandaloneTwoColumnTheme;
  }
  return STANDALONE_ONE_COLUMN_BACKGROUNDS.some(
    (option) => option.value === rawBackground && option.theme === 'dark',
  )
    ? 'dark'
    : STANDALONE_ONE_COLUMN_DEFAULTS.theme;
}

/** Background allowed for the theme, else the theme default (white or navy). */
export function resolveStandaloneOneColumnBackground(
  raw: string | undefined,
  theme: StandaloneTwoColumnTheme,
): StandaloneOneColumnBackground {
  const allowed = standaloneTwoColumnOptionsForTheme(STANDALONE_ONE_COLUMN_BACKGROUNDS, theme);
  return allowed.some((option) => option.value === raw)
    ? (raw as StandaloneOneColumnBackground)
    : defaultStandaloneTwoColumnBackground(theme);
}

export function resolveStandaloneOneColumnBodySize(
  raw: string | undefined,
): StandaloneOneColumnBodySize {
  return STANDALONE_ONE_COLUMN_BODY_SIZES.some((option) => option.value === raw)
    ? (raw as StandaloneOneColumnBodySize)
    : STANDALONE_ONE_COLUMN_DEFAULTS.bodySize;
}

export function resolveStandaloneOneColumnAlignment(
  raw: string | undefined,
): StandaloneOneColumnAlignment {
  return STANDALONE_ONE_COLUMN_ALIGNMENTS.some((option) => option.value === raw)
    ? (raw as StandaloneOneColumnAlignment)
    : STANDALONE_ONE_COLUMN_DEFAULTS.alignment;
}

export function resolveStandaloneOneColumnHeadingLevel(
  raw: string | undefined,
): StandaloneOneColumnHeadingLevel {
  return STANDALONE_ONE_COLUMN_HEADING_LEVELS.some((option) => option.value === raw)
    ? (raw as StandaloneOneColumnHeadingLevel)
    : STANDALONE_ONE_COLUMN_DEFAULTS.headingLevel;
}

// Colours, padding and buttons resolve exactly as in the two-column block.
export {
  resolveStandaloneTwoColumnTextColor as resolveStandaloneOneColumnTextColor,
  resolveStandaloneTwoColumnBackgroundPosition as resolveStandaloneOneColumnBackgroundPosition,
  resolveStandaloneTwoColumnBackgroundSize as resolveStandaloneOneColumnBackgroundSize,
  resolveStandaloneTwoColumnEyebrowColor as resolveStandaloneOneColumnEyebrowColor,
  resolveStandaloneTwoColumnPadding as resolveStandaloneOneColumnPadding,
  resolveStandaloneTwoColumnButtonStyle as resolveStandaloneOneColumnButtonStyle,
  resolveStandaloneTwoColumnButtonAction as resolveStandaloneOneColumnButtonAction,
  standaloneTwoColumnButtonAppearance as standaloneOneColumnButtonAppearance,
  isStandaloneTwoColumnDarkTheme as isStandaloneOneColumnDarkTheme,
} from '../standaloneTwoColumn/options';
