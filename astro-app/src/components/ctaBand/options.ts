/**
 * Single source of truth for CTA Band options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * One `theme` sets the background and text colour. There is no separate
 * background or text colour field, so editors cannot pick a pair that fails
 * contrast. The button colour is its own constrained choice (navy or red,
 * below). Add a theme here, then its CSS in CtaBandBlock.astro
 * (`.cta-band--<value>`); the Studio list and Storybook pick it up.
 *
 * Hex values in the titles are live's; the tokens can differ by one step
 * (soft blue uses --blue-90, #CEDFFD).
 *
 * Default: soft blue (#CEDFFC, token --blue-90), the live
 * roller.software/get-started closing section "Run your business all from one
 * platform".
 */

import {
  STANDALONE_TWO_COLUMN_HEADING_WRAPS,
  resolveStandaloneTwoColumnHeadingWrap,
  type StandaloneTwoColumnHeadingWrap,
} from '../standaloneTwoColumn/options';

export const CTA_BAND_THEMES = [
  { title: 'Soft blue (#CEDFFC), navy text', value: 'softBlue', dark: false },
  { title: 'Light blue (#F5F8FF), navy text', value: 'lightBlue', dark: false },
  { title: 'Navy (#033180), white text', value: 'navy', dark: true },
  { title: 'Dark blue (#011840), white text', value: 'darkBlue', dark: true },
  { title: 'Bright blue (#0960F6), white text', value: 'brightBlue', dark: true },
] as const;

/**
 * Button colour. Navy (#033180, token --primary-50) is the default on every
 * page (live feature pages' closing band; requested for all bands). On the
 * dark themes a navy button would disappear into the band, so it renders
 * white there; red and blue keep their colour on every theme.
 */
export const CTA_BAND_BUTTON_COLOURS = [
  { title: 'Navy (#033180)', value: 'navy' },
  { title: 'Red (#FF290C)', value: 'red' },
  { title: 'Blue (#0960F6)', value: 'blue' },
] as const;

/** Width of the text from 768px, on a 12-column grid; the button takes the rest. */
export const CTA_BAND_COPY_WIDTHS = [
  { title: 'Normal (9 of 12 columns)', value: 'normal' },
  { title: 'Wide (10 of 12 columns)', value: 'wide' },
] as const;

/** Heading size: 48px, or 40px with 18px text (live /resources/featured). */
export const CTA_BAND_HEADING_SIZES = [
  { title: 'Normal (48px)', value: 'normal' },
  { title: 'Small (40px)', value: 'small' },
] as const;

/** Side of the optional picture from 1024px; below that it sits on top. */
export const CTA_BAND_IMAGE_SIDES = [
  { title: 'Right', value: 'right' },
  { title: 'Left', value: 'left' },
] as const;

/** Heading line breaks: same choice as the Two Column block. */
export const CTA_BAND_HEADING_WRAPS = STANDALONE_TWO_COLUMN_HEADING_WRAPS;

/** Editor limits, shared by schema validation and the component. */
export const CTA_BAND_LIMITS = {
  headingMax: 90,
  eyebrowMax: 60,
  /** Soft limit: longer text still renders. */
  textRecommendedMax: 240,
  buttonLabelMax: 30,
} as const;

export const CTA_BAND_DEFAULTS = {
  theme: 'softBlue',
  buttonColour: 'navy',
  copyWidth: 'normal',
  headingSize: 'normal',
  imageSide: 'right',
} as const;

export type CtaBandTheme = (typeof CTA_BAND_THEMES)[number]['value'];
export type CtaBandButtonColour = (typeof CTA_BAND_BUTTON_COLOURS)[number]['value'];

export type CtaBandCopyWidth = (typeof CTA_BAND_COPY_WIDTHS)[number]['value'];
export type CtaBandHeadingSize = (typeof CTA_BAND_HEADING_SIZES)[number]['value'];
export type CtaBandImageSide = (typeof CTA_BAND_IMAGE_SIDES)[number]['value'];
export type CtaBandHeadingWrap = StandaloneTwoColumnHeadingWrap;

/** `{ title, value }` lists for Sanity `options.list`. */
export function toSanityList<T extends readonly { title: string; value: string }[]>(
  options: T,
): { title: string; value: T[number]['value'] }[] {
  return options.map(({ title, value }) => ({ title, value }));
}

/** Unset or unknown: the default theme. */
export function resolveCtaBandTheme(raw: string | undefined): CtaBandTheme {
  return CTA_BAND_THEMES.some((option) => option.value === raw)
    ? (raw as CtaBandTheme)
    : CTA_BAND_DEFAULTS.theme;
}

/** Unset or unknown: navy. */
export function resolveCtaBandButtonColour(raw: string | undefined): CtaBandButtonColour {
  return CTA_BAND_BUTTON_COLOURS.some((option) => option.value === raw)
    ? (raw as CtaBandButtonColour)
    : CTA_BAND_DEFAULTS.buttonColour;
}

/** Unset or unknown: 9 columns. */
export function resolveCtaBandCopyWidth(raw: string | undefined): CtaBandCopyWidth {
  return CTA_BAND_COPY_WIDTHS.some((option) => option.value === raw)
    ? (raw as CtaBandCopyWidth)
    : CTA_BAND_DEFAULTS.copyWidth;
}

/** Unset or unknown: 48px. */
export function resolveCtaBandHeadingSize(raw: string | undefined): CtaBandHeadingSize {
  return CTA_BAND_HEADING_SIZES.some((option) => option.value === raw)
    ? (raw as CtaBandHeadingSize)
    : CTA_BAND_DEFAULTS.headingSize;
}

/** Unset or unknown: right. */
export function resolveCtaBandImageSide(raw: string | undefined): CtaBandImageSide {
  return raw === 'left' ? 'left' : CTA_BAND_DEFAULTS.imageSide;
}

export const resolveCtaBandHeadingWrap = resolveStandaloneTwoColumnHeadingWrap;

/** Foundation Button tone for a colour on a theme: navy turns white on dark bands. */
export function ctaBandButtonTone(colour: CtaBandButtonColour, isDarkTheme: boolean): 'navy' | 'red' | 'blue' | 'white' {
  if (colour === 'red' || colour === 'blue') return colour;
  return isDarkTheme ? 'white' : 'navy';
}

export function isCtaBandDarkTheme(theme: CtaBandTheme): boolean {
  return CTA_BAND_THEMES.find((option) => option.value === theme)?.dark ?? false;
}
