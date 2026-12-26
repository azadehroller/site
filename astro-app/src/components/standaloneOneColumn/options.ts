/**
 * Single source of truth for Standalone One Column Block options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * One column of copy (eyebrow, heading, body, buttons) and an optional
 * image above or below it: the live heading-composition section intro
 * (BLK-02, left or centred), e.g. the features index "USER REVIEWS / See
 * what other operators have to say", and the boxed promo card (bowling
 * QubicaAMF, a logo lockup above the heading).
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
  defaultStandaloneTwoColumnEyebrowColor,
  standaloneTwoColumnOptionsForTheme,
  STANDALONE_TWO_COLUMN_BACKGROUND_POSITIONS,
  STANDALONE_TWO_COLUMN_BACKGROUND_SIZES,
  STANDALONE_TWO_COLUMN_BODY_SIZES,
  STANDALONE_TWO_COLUMN_BUTTON_ACTIONS,
  STANDALONE_TWO_COLUMN_BUTTON_STYLES,
  STANDALONE_TWO_COLUMN_DEFAULTS,
  STANDALONE_TWO_COLUMN_EYEBROW_COLORS,
  STANDALONE_TWO_COLUMN_HEADING_LEVELS,
  STANDALONE_TWO_COLUMN_HEADING_WRAPS,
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
/** The shared list plus the light blue of the live /company-facts and /guest-experience heroes. */
export const STANDALONE_ONE_COLUMN_EYEBROW_COLORS = [
  ...STANDALONE_TWO_COLUMN_EYEBROW_COLORS,
  { title: 'Bright blue', value: 'brightBlue', themes: ['dark'] },
] as const;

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

export const STANDALONE_ONE_COLUMN_HEADING_WRAPS = STANDALONE_TWO_COLUMN_HEADING_WRAPS;

/**
 * Size of an H2 to H4. Normal is the section heading (up to 48px); Medium is
 * 40px (25px on phones), the closing text of the live industry sub-pages. An
 * H1 keeps the hero size (48px, 40px on phones) unless it is set to Section:
 * the section heading look (48px, 28px on phones), the live industries index
 * hero; or to Large: the live solution page heroes (fluid up to 64px, 57.6px
 * at 1440, 36px on phones), same scale as Large on the two-column block.
 * Section and Large apply at any level. A boxed card keeps its own size.
 */
export const STANDALONE_ONE_COLUMN_HEADING_SIZES = [
  { title: 'Normal (48px)', value: 'normal' },
  { title: 'Small (30px, fact sheets with many short sections)', value: 'small' },
  { title: 'Medium (40px)', value: 'medium' },
  { title: 'Section (48px, 28px on phones; also on an H1)', value: 'section' },
  { title: 'Large (bigger hero, up to 64px, 36px on phones; also on an H1)', value: 'large' },
] as const;

/**
 * Width of the heading and paragraphs. Normal keeps a readable measure
 * (768px); Wide lets them use the full 1312px column (live industries index
 * hero). Extra large paragraphs are always wide.
 */
export const STANDALONE_ONE_COLUMN_TEXT_WIDTHS = [
  { title: 'Normal (up to 768px)', value: 'normal' },
  { title: 'Wide (up to 1312px, short hero intros)', value: 'wide' },
] as const;

/**
 * Buttons under the text, or to its right from 768px (text on 9 of 12
 * columns, live industry sub-page closing text). Beside applies to left
 * aligned text; phones always stack.
 */
export const STANDALONE_ONE_COLUMN_BUTTON_POSITIONS = [
  { title: 'Under the text', value: 'below' },
  { title: 'Beside the text (from tablet)', value: 'beside' },
] as const;

/**
 * Layout of the optional HubSpot form. Two columns (from tablet) puts the last
 * two rows of the form on the right, the rest on the left: live
 * /industries/family-entertainment-centers, where those rows are a select and
 * the message box. Phones always stack.
 */
export const STANDALONE_ONE_COLUMN_FORM_LAYOUTS = [
  { title: 'One column', value: 'stacked' },
  { title: 'Two columns (last two rows on the right, from tablet)', value: 'twoColumns' },
] as const;

/**
 * Optional image (E3): a partner logo lockup above the heading (bowling
 * QubicaAMF promo) or a logo wall below the text (index). Below sits between
 * the text and the buttons. Beside works in a boxed card only (live /solutions
 * partner band): text on 3/4, image on 1/4 from 1032px, stacked below that.
 */
export const STANDALONE_ONE_COLUMN_IMAGE_POSITIONS = [
  { title: 'Above the text', value: 'above' },
  { title: 'Below the text', value: 'below' },
  { title: 'Beside the text (boxed card)', value: 'beside' },
] as const;

/**
 * Largest width the image may take; it never grows past its own size, and
 * shrinks with the column on phones. The pixel values are the layout.css
 * container tokens (`px` feeds the `sizes` attribute, which cannot read CSS
 * variables).
 */
export const STANDALONE_ONE_COLUMN_IMAGE_WIDTHS = [
  { title: 'Small (up to 544px, logos)', value: 'small', px: 544 },
  { title: 'Medium (up to 768px)', value: 'medium', px: 768 },
  { title: 'Large (up to 1012px)', value: 'large', px: 1012 },
  { title: 'Full column (up to 1312px)', value: 'full', px: 1312 },
  { title: 'Edge to edge of the screen (logo wall)', value: 'bleed', px: 1920 },
] as const;

/**
 * Boxed card (DQ-9): the block sits in a rounded card filled with its
 * Background (and background image); the section around the card takes the
 * colour chosen here. Live: the bowling QubicaAMF promo, a navy card on light
 * blue. Only light surrounds: a card reads as a card on a light page. An
 * optional decorative image can cover the surround (live /solutions partner
 * band).
 */
export const STANDALONE_ONE_COLUMN_BOXED = [
  { title: 'No card (full width)', value: 'none' },
  { title: 'Card on white', value: 'white' },
  { title: 'Card on light blue (#F5F8FF)', value: 'lightBlue' },
  { title: 'Card on soft blue (#EBF2FE)', value: 'softBlue' },
] as const;

/**
 * Largest width of an image beside the text while it is stacked (px, feeds
 * `sizes`). Live's two award badges are 323px wide together.
 */
export const STANDALONE_ONE_COLUMN_BESIDE_IMAGE_STACKED = 320;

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
  imagePosition: 'above',
  imageWidth: 'small',
  boxed: 'none',
  headingSize: 'normal',
  textWidth: 'normal',
  buttonPosition: 'below',
  formLayout: 'stacked',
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
export type StandaloneOneColumnImagePosition = OptionValue<typeof STANDALONE_ONE_COLUMN_IMAGE_POSITIONS>;
export type StandaloneOneColumnImageWidth = OptionValue<typeof STANDALONE_ONE_COLUMN_IMAGE_WIDTHS>;
export type StandaloneOneColumnBoxed = OptionValue<typeof STANDALONE_ONE_COLUMN_BOXED>;

export type StandaloneOneColumnHeadingSize = OptionValue<typeof STANDALONE_ONE_COLUMN_HEADING_SIZES>;
export type StandaloneOneColumnTextWidth = OptionValue<typeof STANDALONE_ONE_COLUMN_TEXT_WIDTHS>;
export type StandaloneOneColumnButtonPosition = OptionValue<typeof STANDALONE_ONE_COLUMN_BUTTON_POSITIONS>;

export function resolveStandaloneOneColumnHeadingSize(
  raw: string | undefined,
): StandaloneOneColumnHeadingSize {
  return STANDALONE_ONE_COLUMN_HEADING_SIZES.some((option) => option.value === raw)
    ? (raw as StandaloneOneColumnHeadingSize)
    : STANDALONE_ONE_COLUMN_DEFAULTS.headingSize;
}

export function resolveStandaloneOneColumnTextWidth(
  raw: string | undefined,
): StandaloneOneColumnTextWidth {
  return STANDALONE_ONE_COLUMN_TEXT_WIDTHS.some((option) => option.value === raw)
    ? (raw as StandaloneOneColumnTextWidth)
    : STANDALONE_ONE_COLUMN_DEFAULTS.textWidth;
}

export type StandaloneOneColumnFormLayout = OptionValue<typeof STANDALONE_ONE_COLUMN_FORM_LAYOUTS>;

export function resolveStandaloneOneColumnFormLayout(
  raw: string | undefined,
): StandaloneOneColumnFormLayout {
  return STANDALONE_ONE_COLUMN_FORM_LAYOUTS.some((option) => option.value === raw)
    ? (raw as StandaloneOneColumnFormLayout)
    : STANDALONE_ONE_COLUMN_DEFAULTS.formLayout;
}

export function resolveStandaloneOneColumnButtonPosition(
  raw: string | undefined,
): StandaloneOneColumnButtonPosition {
  return STANDALONE_ONE_COLUMN_BUTTON_POSITIONS.some((option) => option.value === raw)
    ? (raw as StandaloneOneColumnButtonPosition)
    : STANDALONE_ONE_COLUMN_DEFAULTS.buttonPosition;
}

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

export function resolveStandaloneOneColumnImagePosition(
  raw: string | undefined,
): StandaloneOneColumnImagePosition {
  return STANDALONE_ONE_COLUMN_IMAGE_POSITIONS.some((option) => option.value === raw)
    ? (raw as StandaloneOneColumnImagePosition)
    : STANDALONE_ONE_COLUMN_DEFAULTS.imagePosition;
}

/** Width option, falling back to the default (small, for logos). */
export function resolveStandaloneOneColumnImageWidth(
  raw: string | undefined,
): (typeof STANDALONE_ONE_COLUMN_IMAGE_WIDTHS)[number] {
  return (
    STANDALONE_ONE_COLUMN_IMAGE_WIDTHS.find((option) => option.value === raw) ??
    STANDALONE_ONE_COLUMN_IMAGE_WIDTHS.find(
      (option) => option.value === STANDALONE_ONE_COLUMN_DEFAULTS.imageWidth,
    ) ??
    STANDALONE_ONE_COLUMN_IMAGE_WIDTHS[0]
  );
}

export function resolveStandaloneOneColumnBoxed(raw: string | undefined): StandaloneOneColumnBoxed {
  return STANDALONE_ONE_COLUMN_BOXED.some((option) => option.value === raw)
    ? (raw as StandaloneOneColumnBoxed)
    : STANDALONE_ONE_COLUMN_DEFAULTS.boxed;
}

export type StandaloneOneColumnEyebrowColor = (typeof STANDALONE_ONE_COLUMN_EYEBROW_COLORS)[number]['value'];

export function resolveStandaloneOneColumnEyebrowColor(
  raw: string | undefined,
  theme: StandaloneTwoColumnTheme,
): StandaloneOneColumnEyebrowColor {
  const allowed = standaloneTwoColumnOptionsForTheme(STANDALONE_ONE_COLUMN_EYEBROW_COLORS, theme);
  return allowed.find((option) => option.value === raw)?.value ?? defaultStandaloneTwoColumnEyebrowColor(theme);
}

// Colours, padding and buttons resolve exactly as in the two-column block.
export {
  resolveStandaloneTwoColumnTextColor as resolveStandaloneOneColumnTextColor,
  resolveStandaloneTwoColumnBackgroundPosition as resolveStandaloneOneColumnBackgroundPosition,
  resolveStandaloneTwoColumnBackgroundSize as resolveStandaloneOneColumnBackgroundSize,
  resolveStandaloneTwoColumnHeadingWrap as resolveStandaloneOneColumnHeadingWrap,
  resolveStandaloneTwoColumnPadding as resolveStandaloneOneColumnPadding,
  resolveStandaloneTwoColumnButtonStyle as resolveStandaloneOneColumnButtonStyle,
  resolveStandaloneTwoColumnButtonAction as resolveStandaloneOneColumnButtonAction,
  standaloneTwoColumnButtonAppearance as standaloneOneColumnButtonAppearance,
  isStandaloneTwoColumnDarkTheme as isStandaloneOneColumnDarkTheme,
} from '../standaloneTwoColumn/options';
