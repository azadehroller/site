/**
 * Single source of truth for Standalone Two Column Block options.
 *
 * The Astro component, Storybook stories, and the Sanity schema all read
 * these lists. Add a button style / background / size here and:
 *   1. Storybook galleries pick it up automatically
 *   2. TypeScript flags any story or field that is now invalid
 *   3. Studio dropdowns stay in sync
 *
 * Add matching CSS in StandaloneTwoColumnBlock.astro (class names use the
 * `value`, e.g. `.s2c-btn--green` or `.s2c--bg-green`).
 *
 * Theme is the parent colour system. Light theme only offers dark-on-light
 * colours; dark theme only offers light-on-dark colours. Heading and body
 * share one text colour — they are not picked separately.
 */

import { CONSENSUS_ACTION } from '../consensus/options';

export const STANDALONE_TWO_COLUMN_THEMES = [
  { title: 'Light', value: 'light' },
  { title: 'Dark', value: 'dark' },
] as const;

export const STANDALONE_TWO_COLUMN_BACKGROUNDS = [
  { title: 'White', value: 'white', theme: 'light' },
  { title: 'Light blue', value: 'lightBlue', theme: 'light' },
  { title: 'Navy', value: 'navy', theme: 'dark' },
  { title: 'Dark blue', value: 'darkBlue', theme: 'dark' },
] as const;

/**
 * Backgrounds offered by the Standalone Two Column block itself: the shared
 * list plus soft blue (#EBF2FE, token `--blue-95`), the background of the live
 * feature-page row sections. Kept separate so the other blocks that spread
 * the shared list do not gain an option they have no CSS for.
 */
export const STANDALONE_TWO_COLUMN_SECTION_BACKGROUNDS = [
  ...STANDALONE_TWO_COLUMN_BACKGROUNDS,
  { title: 'Soft blue (#EBF2FE)', value: 'softBlue', theme: 'light' },
] as const;

/**
 * Only the Standalone Two Column block has CSS for the last two: pale blue
 * (#CEDFFD, live /centeredge-software-alternative rows) and purple (#603FF5,
 * live /guest-experience show promo).
 */
export const STANDALONE_TWO_COLUMN_BLOCK_BACKGROUNDS = [
  ...STANDALONE_TWO_COLUMN_SECTION_BACKGROUNDS,
  { title: 'Pale blue (#CEDFFD)', value: 'paleBlue', theme: 'light' },
  { title: 'Purple (#603FF5)', value: 'purple', theme: 'dark' },
] as const;

/** Optional decorative image behind the section (CSS background, no alt text). */
export const STANDALONE_TWO_COLUMN_BACKGROUND_POSITIONS = [
  { title: 'Center', value: 'center' },
  { title: 'Top', value: 'top' },
  { title: 'Bottom', value: 'bottom' },
] as const;

export const STANDALONE_TWO_COLUMN_BACKGROUND_SIZES = [
  { title: 'Cover', value: 'cover' },
  { title: 'Contain', value: 'contain' },
] as const;

/** What a button does: open a link, a Wistia video in a popover, or a Consensus demo in a dialog. */
export const STANDALONE_TWO_COLUMN_BUTTON_ACTIONS = [
  { title: 'Open a link', value: 'link' },
  { title: 'Play a Wistia video', value: 'wistia' },
  CONSENSUS_ACTION,
] as const;

export const STANDALONE_TWO_COLUMN_TEXT_COLORS = [
  { title: 'Navy', value: 'navy', themes: ['light'] },
  { title: 'Dark', value: 'dark', themes: ['light'] },
  { title: 'White', value: 'white', themes: ['dark'] },
  { title: 'Light blue', value: 'lightBlue', themes: ['dark'] },
] as const;

export const STANDALONE_TWO_COLUMN_MEDIA_SIDES = [
  { title: 'Left', value: 'left' },
  { title: 'Right', value: 'right' },
] as const;

export const STANDALONE_TWO_COLUMN_MEDIA_TYPES = [
  { title: 'Image', value: 'image' },
  { title: 'Wistia video', value: 'wistia' },
  { title: 'Two figures', value: 'figures' },
] as const;

/** Media type "Two figures" (live /2026-benchmark-report). */
export const STANDALONE_TWO_COLUMN_FIGURE_STYLES = [
  { title: 'Bars', value: 'bars' },
  { title: 'Circles', value: 'circles' },
] as const;

export const STANDALONE_TWO_COLUMN_FIGURES_MAX = 2;

export const STANDALONE_TWO_COLUMN_IMAGE_LOADING = [
  { title: 'Lazy', value: 'lazy' },
  { title: 'Eager', value: 'eager' },
] as const;

export const STANDALONE_TWO_COLUMN_STAT_PLACEMENTS = [
  { title: 'In the content column', value: 'content' },
  { title: 'Overlay on media', value: 'mediaOverlay' },
] as const;

export const STANDALONE_TWO_COLUMN_EYEBROW_COLORS = [
  { title: 'Red', value: 'red', themes: ['light', 'dark'] },
  { title: 'Blue', value: 'blue', themes: ['light'] },
  { title: 'Navy', value: 'navy', themes: ['light'] },
  { title: 'Dark', value: 'dark', themes: ['light'] },
  { title: 'Light blue', value: 'lightBlue', themes: ['light', 'dark'] },
  { title: 'Gradient', value: 'gradient', themes: ['light', 'dark'] },
  { title: 'White', value: 'white', themes: ['dark'] },
] as const;

/** The list above plus the report-page colours. Two Column block only: the shared list also feeds other blocks. */
export const STANDALONE_TWO_COLUMN_SECTION_EYEBROW_COLORS = [
  ...STANDALONE_TWO_COLUMN_EYEBROW_COLORS,
  { title: 'Purple', value: 'purple', themes: ['light'] },
  { title: 'Violet', value: 'violet', themes: ['dark'] },
  { title: 'Bright blue', value: 'brightBlue', themes: ['dark'] },
  { title: 'Sky blue', value: 'sky', themes: ['dark'] },
] as const;

/**
 * Heading look. Normal follows the level (as an H1 the live homepage and
 * feature-page hero: 36px on phones, 48px with tight 1.12 lines from 768px;
 * otherwise the section size). Section, Large and Title ignore the level, so
 * a hero H1 can take the look live gives that page: live's h2-heading (28px
 * on phones, 48px desktop), h1-heading (36px on phones, up to 58px desktop)
 * or the h1 element of the industry-page heroes (Title: 40px on phones, 48px
 * from 768px, 1.25 lines throughout; the One Column block's H1 look). Medium
 * is live's h3-heading (26px on phones, 40px desktop) on the industries index.
 * Retired values ("big", "bigger") were identical to Normal and still render
 * as Normal.
 */
export const STANDALONE_TWO_COLUMN_HEADING_SIZES = [
  { title: 'Normal (set by the heading level)', value: 'normal' },
  { title: 'Section (smaller hero, same as section headings)', value: 'section' },
  { title: 'Large (bigger hero)', value: 'large' },
  { title: 'Title (industry-page hero: 48px, 40px on phones)', value: 'title' },
  { title: 'Medium (40px, 26px on phones)', value: 'medium' },
] as const;

/**
 * Document outline level, separate from the visual size above. H1 is for the
 * page hero only (one per page); H2 is the default for every other section.
 */
export const STANDALONE_TWO_COLUMN_HEADING_LEVELS = [
  { title: 'H1 (page hero only)', value: 'h1' },
  { title: 'H2', value: 'h2' },
  { title: 'H3', value: 'h3' },
] as const;

/**
 * Section padding steps. `default` is the original block spacing; `small`
 * and `none` let consecutive rows sit close together (live homepage feature
 * rows, hero that runs into the logo wall).
 */
export const STANDALONE_TWO_COLUMN_PADDINGS = [
  { title: 'Default', value: 'default' },
  { title: 'Small', value: 'small' },
  { title: 'None', value: 'none' },
] as const;

/**
 * Paddings of the Two Column block itself: the shared list plus 48px, the
 * space below the live competitor-page heroes. Kept separate so the blocks
 * that share the list above do not gain an option they have no CSS for.
 */
export const STANDALONE_TWO_COLUMN_SECTION_PADDINGS = [
  ...STANDALONE_TWO_COLUMN_PADDINGS,
  { title: 'Medium (48px)', value: 'medium' },
] as const;

/** Space between "More rows". Unset keeps the usual 80px. */
export const STANDALONE_TWO_COLUMN_ROW_GAPS = [
  { title: 'Close (64px)', value: 'close' },
  { title: 'Lines between the rows (small pictures)', value: 'lined' },
] as const;

export const STANDALONE_TWO_COLUMN_BODY_SIZES = [
  { title: 'Small', value: 'small' },
  { title: 'Normal', value: 'normal' },
  { title: 'Large', value: 'large' },
] as const;

/**
 * Line and list spacing of the body on the live report pages. Unset keeps the
 * usual spacing.
 */
export const STANDALONE_TWO_COLUMN_BODY_SPACINGS = [
  { title: 'Report: taller lines, tight list at 16px', value: 'report' },
  { title: 'Report: taller lines, tight list in the text size', value: 'reportLargeList' },
] as const;

export const STANDALONE_TWO_COLUMN_LAYOUTS = [
  { title: 'Equal columns', value: 'equal' },
  { title: 'Bigger left column', value: 'biggerLeft' },
  { title: 'Bigger text column (7 of 12 columns)', value: 'widerText' },
  { title: 'Wide text column (8 of 12 columns)', value: 'wideText' },
  { title: 'Biggest text column (9 of 12 columns, for a logo beside the text)', value: 'widestText' },
  { title: 'Bigger media column (7 of 12 columns)', value: 'widerMedia' },
  { title: 'Wide media column (8 of 12 columns)', value: 'wideMedia' },
] as const;

/**
 * Hero spacing of the live industry sub-pages and competitor pages. Unset keeps the block's usual
 * spacing. Roomy: text starts 32px further in on desktop; on phones the
 * image runs edge to edge with more space around the text. Compact: 24px
 * between text and button, image tight to the text on phones. Compact, lower
 * image: the same with 32px above the image, on phones too. Open and Open,
 * lower image: the same pair with 40px between text and button (36px on
 * phones).
 */
export const STANDALONE_TWO_COLUMN_HERO_SPACINGS = [
  { title: 'Roomy (image edge to edge on phones)', value: 'roomy' },
  { title: 'Compact', value: 'compact' },
  { title: 'Compact, image 32px lower', value: 'compactLowImage' },
  { title: 'Open (40px above the button)', value: 'open' },
  { title: 'Open, image 32px lower', value: 'openLowImage' },
] as const;

/**
 * Media edge to edge below 768px (live competitor-page heroes). The value also
 * sets the space between text and media on phones, whichever comes first: none
 * or 32px. It replaces the space the hero spacing would give there; with the
 * media on top, a "lower image" still keeps its 32px above the media. Unset
 * keeps the media within the side padding.
 */
export const STANDALONE_TWO_COLUMN_PHONE_MEDIA = [
  { title: 'Edge to edge, tight to the text', value: 'edge' },
  { title: 'Edge to edge, 32px from the text', value: 'edgeSpaced' },
] as const;

/** Largest width of the image inside its column. */
export const STANDALONE_TWO_COLUMN_IMAGE_WIDTHS = [
  { title: 'Fill the column', value: 'full' },
  { title: 'Up to 640px, centred', value: 'medium' },
  { title: 'Up to 300px, centred', value: 'small' },
] as const;

/**
 * How heading lines break. Balanced evens out the lines; Fill uses the whole
 * width before it breaks (live industry sub-page headings). Shared with the
 * One Column block and the CTA Band.
 */
export const STANDALONE_TWO_COLUMN_HEADING_WRAPS = [
  { title: 'Balanced lines', value: 'balance' },
  { title: 'Fill the width', value: 'fill' },
] as const;

/** Quote text: 16px, or the 18px customer-story quote with more space around it. */
export const STANDALONE_TWO_COLUMN_QUOTE_SIZES = [
  { title: 'Normal (16px)', value: 'normal' },
  { title: 'Large (18px, customer stories)', value: 'large' },
] as const;

/**
 * Quote image: a customer logo beside the name (contained, up to 130px wide)
 * or a round 72px portrait of the person above the quote (live industries
 * index). Unset is the logo.
 */
export const STANDALONE_TWO_COLUMN_QUOTE_IMAGE_STYLES = [
  { title: 'Logo, beside the name', value: 'logo' },
  { title: 'Round portrait, above the quote', value: 'portrait' },
] as const;

/**
 * Where the quote sits. Other column needs a block without media: heading on
 * one side, quote on the other (live industries index). With media the quote
 * stays under the text.
 */
export const STANDALONE_TWO_COLUMN_QUOTE_PLACEMENTS = [
  { title: 'Under the text', value: 'content' },
  { title: 'In the other column (blocks without media)', value: 'column' },
] as const;

/** Line beside the quote: red, or the blue of the live industries index. */
export const STANDALONE_TWO_COLUMN_QUOTE_LINE_COLORS = [
  { title: 'Red', value: 'red' },
  { title: 'Blue', value: 'blue' },
] as const;

/** Page-specific review badges (used instead of the global set). */
export const STANDALONE_TWO_COLUMN_CUSTOM_BADGES_MAX = 4;

export const STANDALONE_TWO_COLUMN_ROW_MODES = [
  { title: 'Single', value: 'single' },
  { title: 'Column loop', value: 'loop' },
] as const;

/**
 * Visual styles live on the foundation Button. This list is the editor-facing
 * set; `standaloneTwoColumnButtonAppearance` maps each value onto that button.
 */
export const STANDALONE_TWO_COLUMN_BUTTON_STYLES = [
  { title: 'Transparent with red arrow', value: 'transparentRedArrow', kind: 'arrow' },
  { title: 'Transparent with red arrow before the text', value: 'transparentRedArrowLeading', kind: 'arrow' },
  { title: 'Transparent with blue arrow', value: 'transparentBlueArrow', kind: 'arrow' },
  { title: 'Transparent with small chevron', value: 'transparentChevron', kind: 'arrow' },
  { title: 'Red', value: 'red', kind: 'pill' },
  { title: 'Blue', value: 'blue', kind: 'pill' },
  { title: 'Blue with arrow', value: 'blueArrow', kind: 'pill' },
  { title: 'Navy (white on dark backgrounds)', value: 'navy', kind: 'pill' },
  { title: 'White (for dark backgrounds)', value: 'white', kind: 'pill' },
  { title: 'Outlined', value: 'outlined', kind: 'pill' },
] as const;

/** The list above plus purple (live /2025-pulse-report) and a white arrow (live careers page). Two Column block only. */
export const STANDALONE_TWO_COLUMN_SECTION_BUTTON_STYLES = [
  ...STANDALONE_TWO_COLUMN_BUTTON_STYLES,
  { title: 'Purple', value: 'purple', kind: 'pill' },
  { title: 'Transparent with white arrow (for dark backgrounds)', value: 'transparentWhiteArrow', kind: 'arrow' },
] as const;

export const STANDALONE_TWO_COLUMN_DEFAULTS = {
  theme: 'light',
  background: 'white',
  textColor: 'navy',
  layout: 'equal',
  rowMode: 'single',
  mediaSide: 'left',
  mediaType: 'image',
  headingSize: 'normal',
  headingLevel: 'h2',
  padding: 'default',
  bodySize: 'normal',
  eyebrowColor: 'red',
  imageLoading: 'lazy',
  statPlacement: 'content',
  buttonStyle: 'transparentRedArrow',
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  buttonAction: 'link',
  imageWidth: 'full',
  headingWrap: 'balance',
  quoteSize: 'normal',
  quoteImageStyle: 'logo',
  quotePlacement: 'content',
  quoteLineColor: 'red',
  figureStyle: 'bars',
} as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export type StandaloneTwoColumnTheme = OptionValue<typeof STANDALONE_TWO_COLUMN_THEMES>;
export type StandaloneTwoColumnBackground = OptionValue<typeof STANDALONE_TWO_COLUMN_BACKGROUNDS>;
export type StandaloneTwoColumnSectionBackground = OptionValue<typeof STANDALONE_TWO_COLUMN_BLOCK_BACKGROUNDS>;
export type StandaloneTwoColumnBackgroundPosition = OptionValue<typeof STANDALONE_TWO_COLUMN_BACKGROUND_POSITIONS>;
export type StandaloneTwoColumnBackgroundSize = OptionValue<typeof STANDALONE_TWO_COLUMN_BACKGROUND_SIZES>;
export type StandaloneTwoColumnButtonAction = OptionValue<typeof STANDALONE_TWO_COLUMN_BUTTON_ACTIONS>;
export type StandaloneTwoColumnTextColor = OptionValue<typeof STANDALONE_TWO_COLUMN_TEXT_COLORS>;
export type StandaloneTwoColumnLayout = OptionValue<typeof STANDALONE_TWO_COLUMN_LAYOUTS>;
export type StandaloneTwoColumnRowMode = OptionValue<typeof STANDALONE_TWO_COLUMN_ROW_MODES>;
export type StandaloneTwoColumnMediaSide = OptionValue<typeof STANDALONE_TWO_COLUMN_MEDIA_SIDES>;
export type StandaloneTwoColumnMediaType = OptionValue<typeof STANDALONE_TWO_COLUMN_MEDIA_TYPES>;
export type StandaloneTwoColumnImageLoading = OptionValue<typeof STANDALONE_TWO_COLUMN_IMAGE_LOADING>;
export type StandaloneTwoColumnStatPlacement = OptionValue<typeof STANDALONE_TWO_COLUMN_STAT_PLACEMENTS>;
export type StandaloneTwoColumnEyebrowColor = OptionValue<typeof STANDALONE_TWO_COLUMN_EYEBROW_COLORS>;
export type StandaloneTwoColumnHeadingSize = OptionValue<typeof STANDALONE_TWO_COLUMN_HEADING_SIZES>;
export type StandaloneTwoColumnHeadingLevel = OptionValue<typeof STANDALONE_TWO_COLUMN_HEADING_LEVELS>;
export type StandaloneTwoColumnPadding = OptionValue<typeof STANDALONE_TWO_COLUMN_PADDINGS>;
export type StandaloneTwoColumnSectionPadding = OptionValue<typeof STANDALONE_TWO_COLUMN_SECTION_PADDINGS>;
export type StandaloneTwoColumnRowGap = OptionValue<typeof STANDALONE_TWO_COLUMN_ROW_GAPS>;
export type StandaloneTwoColumnPhoneMedia = OptionValue<typeof STANDALONE_TWO_COLUMN_PHONE_MEDIA>;
export type StandaloneTwoColumnBodySize = OptionValue<typeof STANDALONE_TWO_COLUMN_BODY_SIZES>;
export type StandaloneTwoColumnButtonStyle = OptionValue<typeof STANDALONE_TWO_COLUMN_BUTTON_STYLES>;
export type StandaloneTwoColumnHeroSpacing = OptionValue<typeof STANDALONE_TWO_COLUMN_HERO_SPACINGS>;
export type StandaloneTwoColumnImageWidth = OptionValue<typeof STANDALONE_TWO_COLUMN_IMAGE_WIDTHS>;
export type StandaloneTwoColumnHeadingWrap = OptionValue<typeof STANDALONE_TWO_COLUMN_HEADING_WRAPS>;
export type StandaloneTwoColumnQuoteSize = OptionValue<typeof STANDALONE_TWO_COLUMN_QUOTE_SIZES>;
export type StandaloneTwoColumnQuoteImageStyle = OptionValue<typeof STANDALONE_TWO_COLUMN_QUOTE_IMAGE_STYLES>;
export type StandaloneTwoColumnQuotePlacement = OptionValue<typeof STANDALONE_TWO_COLUMN_QUOTE_PLACEMENTS>;
export type StandaloneTwoColumnQuoteLineColor = OptionValue<typeof STANDALONE_TWO_COLUMN_QUOTE_LINE_COLORS>;
export type StandaloneTwoColumnSectionEyebrowColor = OptionValue<typeof STANDALONE_TWO_COLUMN_SECTION_EYEBROW_COLORS>;
export type StandaloneTwoColumnSectionButtonStyle = OptionValue<typeof STANDALONE_TWO_COLUMN_SECTION_BUTTON_STYLES>;
export type StandaloneTwoColumnBodySpacing = OptionValue<typeof STANDALONE_TWO_COLUMN_BODY_SPACINGS>;
export type StandaloneTwoColumnFigureStyle = OptionValue<typeof STANDALONE_TWO_COLUMN_FIGURE_STYLES>;
export type StandaloneTwoColumnButtonKind = (typeof STANDALONE_TWO_COLUMN_BUTTON_STYLES)[number]['kind'];

export type StandaloneTwoColumnThemedOption = {
  title: string;
  value: string;
  theme?: string;
  themes?: readonly string[];
};

/** `{ title, value }` lists for Sanity `options.list`. */
export function toSanityList<T extends readonly { title: string; value: string }[]>(
  options: T,
): { title: string; value: T[number]['value'] }[] {
  return options.map(({ title, value }) => ({ title, value }));
}

export function standaloneTwoColumnOptionMatchesTheme(
  option: StandaloneTwoColumnThemedOption,
  theme: StandaloneTwoColumnTheme,
): boolean {
  if (option.themes) return option.themes.includes(theme);
  if (option.theme) return option.theme === theme;
  return true;
}

export function standaloneTwoColumnOptionsForTheme<T extends StandaloneTwoColumnThemedOption>(
  options: readonly T[],
  theme: StandaloneTwoColumnTheme,
): T[] {
  return options.filter((option) => standaloneTwoColumnOptionMatchesTheme(option, theme));
}

export function defaultStandaloneTwoColumnBackground(
  theme: StandaloneTwoColumnTheme,
): StandaloneTwoColumnBackground {
  return theme === 'dark' ? 'navy' : 'white';
}

export function defaultStandaloneTwoColumnTextColor(
  theme: StandaloneTwoColumnTheme,
): StandaloneTwoColumnTextColor {
  return theme === 'dark' ? 'white' : 'navy';
}

export function defaultStandaloneTwoColumnEyebrowColor(
  theme: StandaloneTwoColumnTheme,
): StandaloneTwoColumnEyebrowColor {
  return theme === 'dark' ? 'white' : 'red';
}

function resolveOption<T extends readonly { value: string }[]>(
  options: T,
  raw: string | undefined,
  fallback: T[number]['value'],
): T[number]['value'] {
  return options.some((option) => option.value === raw) ? (raw as T[number]['value']) : fallback;
}

export function resolveStandaloneTwoColumnTheme(
  rawTheme: string | undefined,
  rawBackground?: string,
): StandaloneTwoColumnTheme {
  if (STANDALONE_TWO_COLUMN_THEMES.some((option) => option.value === rawTheme)) {
    return rawTheme as StandaloneTwoColumnTheme;
  }
  if (
    STANDALONE_TWO_COLUMN_BACKGROUNDS.some(
      (option) => option.value === rawBackground && option.theme === 'dark',
    )
  ) {
    return 'dark';
  }
  return STANDALONE_TWO_COLUMN_DEFAULTS.theme;
}

export function resolveStandaloneTwoColumnBackground(
  raw: string | undefined,
  theme?: StandaloneTwoColumnTheme,
): StandaloneTwoColumnBackground {
  const allowed = theme
    ? standaloneTwoColumnOptionsForTheme(STANDALONE_TWO_COLUMN_BACKGROUNDS, theme)
    : [...STANDALONE_TWO_COLUMN_BACKGROUNDS];
  const fallback = theme
    ? defaultStandaloneTwoColumnBackground(theme)
    : STANDALONE_TWO_COLUMN_DEFAULTS.background;
  return resolveOption(allowed, raw, fallback);
}

/** Standalone Two Column only: the shared backgrounds plus its own. */
export function resolveStandaloneTwoColumnSectionBackground(
  raw: string | undefined,
  theme: StandaloneTwoColumnTheme,
): StandaloneTwoColumnSectionBackground {
  return resolveOption(
    standaloneTwoColumnOptionsForTheme(STANDALONE_TWO_COLUMN_BLOCK_BACKGROUNDS, theme),
    raw,
    defaultStandaloneTwoColumnBackground(theme),
  );
}

export function resolveStandaloneTwoColumnTextColor(
  raw: string | undefined,
  theme: StandaloneTwoColumnTheme = STANDALONE_TWO_COLUMN_DEFAULTS.theme,
): StandaloneTwoColumnTextColor {
  return resolveOption(
    standaloneTwoColumnOptionsForTheme(STANDALONE_TWO_COLUMN_TEXT_COLORS, theme),
    raw,
    defaultStandaloneTwoColumnTextColor(theme),
  );
}

export function resolveStandaloneTwoColumnLayout(
  raw: string | undefined,
): StandaloneTwoColumnLayout {
  return resolveOption(
    STANDALONE_TWO_COLUMN_LAYOUTS,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.layout,
  );
}

/** Undefined when unset or unknown, so existing blocks keep their spacing. */
export function resolveStandaloneTwoColumnHeroSpacing(
  raw: string | undefined,
): StandaloneTwoColumnHeroSpacing | undefined {
  return STANDALONE_TWO_COLUMN_HERO_SPACINGS.find((option) => option.value === raw)?.value;
}

export function resolveStandaloneTwoColumnImageWidth(
  raw: string | undefined,
): StandaloneTwoColumnImageWidth {
  return resolveOption(
    STANDALONE_TWO_COLUMN_IMAGE_WIDTHS,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.imageWidth,
  );
}

export function resolveStandaloneTwoColumnHeadingWrap(
  raw: string | undefined,
): StandaloneTwoColumnHeadingWrap {
  return resolveOption(
    STANDALONE_TWO_COLUMN_HEADING_WRAPS,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.headingWrap,
  );
}

export function resolveStandaloneTwoColumnQuoteSize(
  raw: string | undefined,
): StandaloneTwoColumnQuoteSize {
  return resolveOption(
    STANDALONE_TWO_COLUMN_QUOTE_SIZES,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.quoteSize,
  );
}

export function resolveStandaloneTwoColumnQuoteImageStyle(
  raw: string | undefined,
): StandaloneTwoColumnQuoteImageStyle {
  return resolveOption(
    STANDALONE_TWO_COLUMN_QUOTE_IMAGE_STYLES,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.quoteImageStyle,
  );
}

export function resolveStandaloneTwoColumnQuotePlacement(
  raw: string | undefined,
): StandaloneTwoColumnQuotePlacement {
  return resolveOption(
    STANDALONE_TWO_COLUMN_QUOTE_PLACEMENTS,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.quotePlacement,
  );
}

export function resolveStandaloneTwoColumnQuoteLineColor(
  raw: string | undefined,
): StandaloneTwoColumnQuoteLineColor {
  return resolveOption(
    STANDALONE_TWO_COLUMN_QUOTE_LINE_COLORS,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.quoteLineColor,
  );
}

export function resolveStandaloneTwoColumnRowMode(
  raw: string | undefined,
): StandaloneTwoColumnRowMode {
  return resolveOption(
    STANDALONE_TWO_COLUMN_ROW_MODES,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.rowMode,
  );
}

export function isStandaloneTwoColumnLoop(
  layout: StandaloneTwoColumnLayout,
  rowMode: StandaloneTwoColumnRowMode,
): boolean {
  return layout === 'biggerLeft' && rowMode === 'loop';
}

export function resolveStandaloneTwoColumnMediaSide(
  raw: string | undefined,
): StandaloneTwoColumnMediaSide {
  return resolveOption(
    STANDALONE_TWO_COLUMN_MEDIA_SIDES,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.mediaSide,
  );
}

export function resolveStandaloneTwoColumnMediaType(
  raw: string | undefined,
): StandaloneTwoColumnMediaType {
  return resolveOption(
    STANDALONE_TWO_COLUMN_MEDIA_TYPES,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.mediaType,
  );
}

export function resolveStandaloneTwoColumnImageLoading(
  raw: string | undefined,
): StandaloneTwoColumnImageLoading {
  return resolveOption(
    STANDALONE_TWO_COLUMN_IMAGE_LOADING,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.imageLoading,
  );
}

export function resolveStandaloneTwoColumnStatPlacement(
  raw: string | undefined,
): StandaloneTwoColumnStatPlacement {
  return resolveOption(
    STANDALONE_TWO_COLUMN_STAT_PLACEMENTS,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.statPlacement,
  );
}

export function resolveStandaloneTwoColumnEyebrowColor(
  raw: string | undefined,
  theme: StandaloneTwoColumnTheme = STANDALONE_TWO_COLUMN_DEFAULTS.theme,
): StandaloneTwoColumnEyebrowColor {
  return resolveOption(
    standaloneTwoColumnOptionsForTheme(STANDALONE_TWO_COLUMN_EYEBROW_COLORS, theme),
    raw,
    defaultStandaloneTwoColumnEyebrowColor(theme),
  );
}

export function resolveStandaloneTwoColumnSectionEyebrowColor(
  raw: string | undefined,
  theme: StandaloneTwoColumnTheme,
): StandaloneTwoColumnSectionEyebrowColor {
  return resolveOption(
    standaloneTwoColumnOptionsForTheme(STANDALONE_TWO_COLUMN_SECTION_EYEBROW_COLORS, theme),
    raw,
    defaultStandaloneTwoColumnEyebrowColor(theme),
  );
}

export function resolveStandaloneTwoColumnBodySpacing(
  raw: string | undefined,
): StandaloneTwoColumnBodySpacing | undefined {
  return STANDALONE_TWO_COLUMN_BODY_SPACINGS.find((option) => option.value === raw)?.value;
}

export function resolveStandaloneTwoColumnFigureStyle(
  raw: string | undefined,
): StandaloneTwoColumnFigureStyle {
  return resolveOption(
    STANDALONE_TWO_COLUMN_FIGURE_STYLES,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.figureStyle,
  );
}

export function resolveStandaloneTwoColumnHeadingSize(
  raw: string | undefined,
): StandaloneTwoColumnHeadingSize {
  return resolveOption(
    STANDALONE_TWO_COLUMN_HEADING_SIZES,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.headingSize,
  );
}

export function resolveStandaloneTwoColumnHeadingLevel(
  raw: string | undefined,
): StandaloneTwoColumnHeadingLevel {
  return resolveOption(
    STANDALONE_TWO_COLUMN_HEADING_LEVELS,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.headingLevel,
  );
}

export function resolveStandaloneTwoColumnPadding(
  raw: string | undefined,
): StandaloneTwoColumnPadding {
  return resolveOption(
    STANDALONE_TWO_COLUMN_PADDINGS,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.padding,
  );
}

export function resolveStandaloneTwoColumnSectionPadding(
  raw: string | undefined,
): StandaloneTwoColumnSectionPadding {
  return resolveOption(
    STANDALONE_TWO_COLUMN_SECTION_PADDINGS,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.padding,
  );
}

/** Undefined when unset or unknown, so existing blocks keep their spacing. */
export function resolveStandaloneTwoColumnRowGap(
  raw: string | undefined,
): StandaloneTwoColumnRowGap | undefined {
  return STANDALONE_TWO_COLUMN_ROW_GAPS.find((option) => option.value === raw)?.value;
}

/** Undefined when unset or unknown, so existing blocks keep their side padding. */
export function resolveStandaloneTwoColumnPhoneMedia(
  raw: string | undefined,
): StandaloneTwoColumnPhoneMedia | undefined {
  return STANDALONE_TWO_COLUMN_PHONE_MEDIA.find((option) => option.value === raw)?.value;
}

export function resolveStandaloneTwoColumnBodySize(
  raw: string | undefined,
): StandaloneTwoColumnBodySize {
  return resolveOption(
    STANDALONE_TWO_COLUMN_BODY_SIZES,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.bodySize,
  );
}

export function resolveStandaloneTwoColumnButtonStyle(
  raw: string | undefined,
): StandaloneTwoColumnButtonStyle {
  return resolveOption(
    STANDALONE_TWO_COLUMN_BUTTON_STYLES,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.buttonStyle,
  );
}

export function resolveStandaloneTwoColumnSectionButtonStyle(
  raw: string | undefined,
): StandaloneTwoColumnSectionButtonStyle {
  return resolveOption(
    STANDALONE_TWO_COLUMN_SECTION_BUTTON_STYLES,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.buttonStyle,
  );
}

export function resolveStandaloneTwoColumnBackgroundPosition(
  raw: string | undefined,
): StandaloneTwoColumnBackgroundPosition {
  return resolveOption(
    STANDALONE_TWO_COLUMN_BACKGROUND_POSITIONS,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.backgroundPosition,
  );
}

export function resolveStandaloneTwoColumnBackgroundSize(
  raw: string | undefined,
): StandaloneTwoColumnBackgroundSize {
  return resolveOption(
    STANDALONE_TWO_COLUMN_BACKGROUND_SIZES,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.backgroundSize,
  );
}

export function resolveStandaloneTwoColumnButtonAction(
  raw: string | undefined,
): StandaloneTwoColumnButtonAction {
  return resolveOption(
    STANDALONE_TWO_COLUMN_BUTTON_ACTIONS,
    raw,
    STANDALONE_TWO_COLUMN_DEFAULTS.buttonAction,
  );
}

export function isStandaloneTwoColumnDarkBackground(
  background: StandaloneTwoColumnBackground,
): boolean {
  return STANDALONE_TWO_COLUMN_BACKGROUNDS.some(
    (option) => option.value === background && option.theme === 'dark',
  );
}

export function isStandaloneTwoColumnDarkTheme(theme: StandaloneTwoColumnTheme): boolean {
  return theme === 'dark';
}

export function isStandaloneTwoColumnArrowButton(
  style: StandaloneTwoColumnButtonStyle,
): boolean {
  return STANDALONE_TWO_COLUMN_BUTTON_STYLES.some(
    (option) => option.value === style && option.kind === 'arrow',
  );
}

/** Maps an editor button style onto the foundation Button. */
export function standaloneTwoColumnButtonAppearance(
  style: StandaloneTwoColumnButtonStyle,
  theme: StandaloneTwoColumnTheme,
): {
  kind: 'primary' | 'tertiary' | 'quaternary' | 'ghost';
  tone: 'red' | 'blue' | 'navy' | 'white' | 'inherit';
  icon: 'none' | 'trailing' | 'outsideLeading' | 'outsideTrailing';
  iconTone?: 'red' | 'blue';
  iconShape?: 'arrow' | 'chevron';
  stretch: boolean;
} {
  switch (style) {
    case 'red':
      return { kind: 'primary', tone: 'red', icon: 'none', stretch: true };
    case 'blue':
      return { kind: 'primary', tone: 'blue', icon: 'none', stretch: true };
    case 'blueArrow':
      return { kind: 'primary', tone: 'blue', icon: 'trailing', stretch: true };
    case 'navy':
      // Same rule as the CTA band button: navy would disappear on a dark section.
      return { kind: 'primary', tone: theme === 'dark' ? 'white' : 'navy', icon: 'none', stretch: true };
    case 'white':
      return { kind: 'primary', tone: 'white', icon: 'none', stretch: true };
    case 'outlined':
      return {
        kind: 'tertiary',
        tone: theme === 'dark' ? 'white' : 'navy',
        icon: 'none',
        stretch: true,
      };
    case 'transparentBlueArrow':
      return {
        kind: 'quaternary',
        tone: 'inherit',
        icon: 'outsideTrailing',
        iconTone: 'blue',
        stretch: false,
      };
    case 'transparentChevron':
      return {
        kind: 'ghost',
        tone: theme === 'dark' ? 'white' : 'navy',
        icon: 'trailing',
        iconShape: 'chevron',
        stretch: false,
      };
    case 'transparentRedArrowLeading':
      return {
        kind: 'quaternary',
        tone: 'inherit',
        icon: 'outsideLeading',
        iconTone: 'red',
        stretch: false,
      };
    case 'transparentRedArrow':
      return {
        kind: 'quaternary',
        tone: 'inherit',
        icon: 'outsideTrailing',
        iconTone: 'red',
        stretch: false,
      };
  }
}

/** As above, plus the styles that only the Two Column block offers. */
export function standaloneTwoColumnSectionButtonAppearance(
  style: StandaloneTwoColumnSectionButtonStyle,
  theme: StandaloneTwoColumnTheme,
) {
  if (style === 'purple') return { kind: 'primary', tone: 'purple', icon: 'none', stretch: true } as const;
  if (style === 'transparentWhiteArrow') {
    return { kind: 'quaternary', tone: 'inherit', icon: 'outsideTrailing', iconTone: 'white', stretch: false } as const;
  }
  return standaloneTwoColumnButtonAppearance(style, theme);
}
