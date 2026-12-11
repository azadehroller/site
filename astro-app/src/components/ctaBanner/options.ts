/**
 * Single source of truth for CTA Banner options.
 *
 * The Astro component, Storybook stories, and the Sanity schema all read
 * these lists. Theme, text colour, eyebrow colour, section spacing, button
 * styles and image loading reuse the Standalone Two Column lists so every
 * homepage section shares one constrained palette (and the hero's buttons).
 *
 * Backgrounds add one option to the shared list: a white-to-light-blue fade
 * (token `--gradient-white-to-light-blue`), as on the live homepage section
 * "Run your business all from one platform".
 */
import {
  STANDALONE_TWO_COLUMN_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_BUTTON_STYLES,
  STANDALONE_TWO_COLUMN_EYEBROW_COLORS,
  STANDALONE_TWO_COLUMN_IMAGE_LOADING,
  STANDALONE_TWO_COLUMN_PADDINGS,
  STANDALONE_TWO_COLUMN_TEXT_COLORS,
  STANDALONE_TWO_COLUMN_THEMES,
  defaultStandaloneTwoColumnBackground,
  isStandaloneTwoColumnDarkTheme,
  resolveStandaloneTwoColumnButtonStyle,
  resolveStandaloneTwoColumnEyebrowColor,
  resolveStandaloneTwoColumnImageLoading,
  resolveStandaloneTwoColumnPadding,
  resolveStandaloneTwoColumnTextColor,
  resolveStandaloneTwoColumnTheme,
  standaloneTwoColumnButtonAppearance,
  standaloneTwoColumnOptionsForTheme,
  toSanityList,
  type StandaloneTwoColumnButtonStyle,
  type StandaloneTwoColumnEyebrowColor,
  type StandaloneTwoColumnImageLoading,
  type StandaloneTwoColumnPadding,
  type StandaloneTwoColumnTextColor,
  type StandaloneTwoColumnTheme,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const CTA_BANNER_THEMES = STANDALONE_TWO_COLUMN_THEMES;
export const CTA_BANNER_TEXT_COLORS = STANDALONE_TWO_COLUMN_TEXT_COLORS;
export const CTA_BANNER_EYEBROW_COLORS = STANDALONE_TWO_COLUMN_EYEBROW_COLORS;
export const CTA_BANNER_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;
export const CTA_BANNER_BUTTON_STYLES = STANDALONE_TWO_COLUMN_BUTTON_STYLES;
export const CTA_BANNER_IMAGE_LOADING = STANDALONE_TWO_COLUMN_IMAGE_LOADING;

/** Shared section backgrounds plus the light fade. `theme` filters the Studio list. */
export const CTA_BANNER_BACKGROUNDS = [
  ...STANDALONE_TWO_COLUMN_BACKGROUNDS,
  { title: 'White to light blue (fade)', value: 'whiteToLightBlue', theme: 'light' },
] as const;

/** Outline level of the heading. No H1: a CTA banner never opens the page. */
export const CTA_BANNER_HEADING_LEVELS = [
  { title: 'H2', value: 'h2' },
  { title: 'H3', value: 'h3' },
] as const;

export const CTA_BANNER_ALIGNMENTS = [
  { title: 'Left', value: 'left' },
  { title: 'Centre', value: 'center' },
] as const;

/** Editor limits, shared by schema validation and the component. */
export const CTA_BANNER_LIMITS = {
  headingMax: 90,
  /** Soft limit: longer text still renders. */
  textRecommendedMax: 280,
  maxButtons: 2,
  buttonLabelMax: 30,
} as const;

export const CTA_BANNER_DEFAULTS = {
  theme: 'light',
  background: 'whiteToLightBlue',
  textColor: 'navy',
  eyebrowColor: 'red',
  /** Live: content above, image runs to the bottom edge of the section. */
  paddingTop: 'default',
  paddingBottom: 'none',
  headingLevel: 'h2',
  alignment: 'left',
  buttonStyle: 'red',
  imageLoading: 'lazy',
} as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export type CtaBannerTheme = StandaloneTwoColumnTheme;
export type CtaBannerBackground = OptionValue<typeof CTA_BANNER_BACKGROUNDS>;
export type CtaBannerTextColor = StandaloneTwoColumnTextColor;
export type CtaBannerEyebrowColor = StandaloneTwoColumnEyebrowColor;
export type CtaBannerPadding = StandaloneTwoColumnPadding;
export type CtaBannerButtonStyle = StandaloneTwoColumnButtonStyle;
export type CtaBannerImageLoading = StandaloneTwoColumnImageLoading;
export type CtaBannerHeadingLevel = OptionValue<typeof CTA_BANNER_HEADING_LEVELS>;
export type CtaBannerAlignment = OptionValue<typeof CTA_BANNER_ALIGNMENTS>;

function resolveOption<T extends readonly { value: string }[]>(
  options: T,
  raw: string | undefined,
  fallback: T[number]['value'],
): T[number]['value'] {
  return options.some((option) => option.value === raw) ? (raw as T[number]['value']) : fallback;
}

export const resolveCtaBannerTheme = resolveStandaloneTwoColumnTheme;
export const resolveCtaBannerTextColor = resolveStandaloneTwoColumnTextColor;
export const resolveCtaBannerEyebrowColor = resolveStandaloneTwoColumnEyebrowColor;
export const resolveCtaBannerPadding = resolveStandaloneTwoColumnPadding;
export const resolveCtaBannerButtonStyle = resolveStandaloneTwoColumnButtonStyle;
export const resolveCtaBannerImageLoading = resolveStandaloneTwoColumnImageLoading;
export const ctaBannerButtonAppearance = standaloneTwoColumnButtonAppearance;
export const isCtaBannerDarkTheme = isStandaloneTwoColumnDarkTheme;
/**
 * Default background for a theme: the schema's initial value (the light fade)
 * when it suits the theme, otherwise the shared theme default (navy for dark).
 */
export function defaultCtaBannerBackground(theme: CtaBannerTheme): CtaBannerBackground {
  const schemaDefault = CTA_BANNER_DEFAULTS.background;
  return standaloneTwoColumnOptionsForTheme(CTA_BANNER_BACKGROUNDS, theme).some(
    (option) => option.value === schemaDefault,
  )
    ? schemaDefault
    : defaultStandaloneTwoColumnBackground(theme);
}

/**
 * Background for the theme. Unset, unknown, or from the other theme: falls
 * back to the theme's default, which matches the schema's initial value.
 */
export function resolveCtaBannerBackground(
  raw: string | undefined,
  theme: CtaBannerTheme,
): CtaBannerBackground {
  return resolveOption(
    standaloneTwoColumnOptionsForTheme(CTA_BANNER_BACKGROUNDS, theme),
    raw,
    defaultCtaBannerBackground(theme),
  );
}

export function resolveCtaBannerHeadingLevel(raw: string | undefined): CtaBannerHeadingLevel {
  return resolveOption(CTA_BANNER_HEADING_LEVELS, raw, CTA_BANNER_DEFAULTS.headingLevel);
}

export function resolveCtaBannerAlignment(raw: string | undefined): CtaBannerAlignment {
  return resolveOption(CTA_BANNER_ALIGNMENTS, raw, CTA_BANNER_DEFAULTS.alignment);
}
