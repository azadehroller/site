/**
 * Single source of truth for Trusted By Block options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 * Theme, background and section spacing reuse the Standalone Two Column lists
 * so every new standalone block shares one constrained palette. Defaults match
 * the live roller.software/get-started section "Trusted by over 3,500 venues
 * worldwide": light theme on light blue (#F5F8FF, token --blue-99), normal
 * space above, none below (the logo wall sits on the bottom edge).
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

export const TRUSTED_BY_THEMES = STANDALONE_TWO_COLUMN_THEMES;
export const TRUSTED_BY_BACKGROUNDS = [
  ...STANDALONE_TWO_COLUMN_BACKGROUNDS,
  { title: 'White to light blue', value: 'whiteToLightBlue', theme: 'light' },
] as const;

/**
 * bold: red line, bold quote, company logo (live /get-started).
 * light: blue line, regular quote, round photo of the person (live
 * /fr/commencer).
 */
export const TRUSTED_BY_QUOTE_STYLES = [
  { title: 'Bold, red line, company logo', value: 'bold' },
  { title: 'Light, blue line, photo of the person', value: 'light' },
] as const;
export const TRUSTED_BY_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/** Editor limits, shared by schema validation and the component. */
export const TRUSTED_BY_LIMITS = {
  headingMax: 90,
  /** Soft limit: longer quotes still render. */
  quoteRecommendedMax: 400,
  phoneLogosMax: 12,
} as const;

export const TRUSTED_BY_DEFAULTS = {
  theme: 'light',
  background: 'lightBlue',
  quoteStyle: 'bold',
  paddingTop: 'default',
  paddingBottom: 'none',
  /** Live hides the logo wall below 768px. */
  hideImageOnPhones: true,
} as const;

export type TrustedByTheme = StandaloneTwoColumnTheme;
export type TrustedByBackground = (typeof TRUSTED_BY_BACKGROUNDS)[number]['value'];
export type TrustedByQuoteStyle = (typeof TRUSTED_BY_QUOTE_STYLES)[number]['value'];
export type TrustedByPadding = StandaloneTwoColumnPadding;

export function resolveTrustedByQuoteStyle(raw: string | undefined): TrustedByQuoteStyle {
  return (
    TRUSTED_BY_QUOTE_STYLES.find((option) => option.value === raw)?.value ??
    TRUSTED_BY_DEFAULTS.quoteStyle
  );
}

export const resolveTrustedByTheme = resolveStandaloneTwoColumnTheme;
export const resolveTrustedByPadding = resolveStandaloneTwoColumnPadding;
export const isTrustedByDarkTheme = isStandaloneTwoColumnDarkTheme;

/**
 * Default background for a theme: the schema's initial value (light blue)
 * when it suits the theme, otherwise the shared theme default (navy for dark).
 */
export function defaultTrustedByBackground(theme: TrustedByTheme): TrustedByBackground {
  const schemaDefault = TRUSTED_BY_DEFAULTS.background;
  return standaloneTwoColumnOptionsForTheme(TRUSTED_BY_BACKGROUNDS, theme).some(
    (option) => option.value === schemaDefault,
  )
    ? schemaDefault
    : defaultStandaloneTwoColumnBackground(theme);
}

/**
 * Background for the theme. Unset, unknown, or from the other theme: falls
 * back to the theme's default, which matches the schema's initial value.
 */
export function resolveTrustedByBackground(
  raw: string | undefined,
  theme: TrustedByTheme,
): TrustedByBackground {
  const allowed = standaloneTwoColumnOptionsForTheme(TRUSTED_BY_BACKGROUNDS, theme);
  return allowed.some((option) => option.value === raw)
    ? (raw as TrustedByBackground)
    : defaultTrustedByBackground(theme);
}
