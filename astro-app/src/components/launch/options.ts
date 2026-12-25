/**
 * Single source of truth for the Product Launch blocks (/product-launch and
 * /product-launch/<date>).
 *
 * Read by the Astro components, the Storybook fixtures and the Sanity schemas.
 * These blocks are only offered on the `productPage` and `productLandingPage`
 * documents. Values and sizes are live's, read 2026-12-25.
 */
import { toSanityList } from '../standaloneTwoColumn/options';

export { toSanityList };

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

/** Launch Hero: where the text under the title sits. */
export const LAUNCH_HERO_TEXT_WIDTHS = [
  { title: 'Under the title (half the page)', value: 'half' },
  { title: 'Wide, under the title and the date', value: 'wide' },
] as const;

/** Launch Feature: colour of the line above the title. */
export const LAUNCH_EYEBROW_COLOURS = [
  { title: 'Blue', value: 'blue' },
  { title: 'Gradient (AI features)', value: 'gradient' },
] as const;

export const LAUNCH_TEXT_SIZES = [
  { title: 'Normal (18px)', value: 'normal' },
  { title: 'Small (16px, tighter lines)', value: 'small' },
] as const;

export const LAUNCH_PHONE_TITLE_SIZES = [
  { title: 'Normal (32px)', value: 'normal' },
  { title: 'Small (28px), for long names', value: 'small' },
] as const;

export const LAUNCH_BUTTON_STYLES = [
  { title: 'Blue', value: 'blue' },
  { title: 'White with an outline', value: 'white' },
] as const;

export const LAUNCH_MEDIA_TYPES = [
  { title: 'Video', value: 'video' },
  { title: 'Image', value: 'image' },
] as const;

/** Launch Updates: how the groups of links show. */
export const LAUNCH_UPDATES_LAYOUTS = [
  { title: 'Rows that open and close', value: 'accordion' },
  { title: 'Columns, always open', value: 'columns' },
] as const;

/** Launch Updates, columns layout: round icon after the group name. */
export const LAUNCH_GROUP_ICONS = [
  { title: 'Clock', value: 'time' },
  { title: 'Dollar', value: 'money' },
  { title: 'Heart', value: 'heart' },
] as const;

/** Launch Reports: space above the text when there is no picture band. */
export const LAUNCH_REPORTS_SPACES = [
  { title: 'Normal', value: 'normal' },
  { title: 'Large', value: 'large' },
] as const;

export const LAUNCH_LIMITS = {
  eyebrowMax: 60,
  titleMax: 80,
  tagMax: 24,
  buttonsMax: 2,
  highlightsMax: 3,
  releaseFeaturesMax: 6,
  groupsMax: 6,
  reportsMax: 3,
} as const;

export const LAUNCH_DEFAULTS = {
  heroTextWidth: 'half',
  eyebrowColour: 'blue',
  textSize: 'normal',
  phoneTitleSize: 'normal',
  buttonStyle: 'blue',
  mediaType: 'video',
  updatesLayout: 'accordion',
  reportsSpace: 'normal',
} as const;

export type LaunchHeroTextWidth = OptionValue<typeof LAUNCH_HERO_TEXT_WIDTHS>;
export type LaunchEyebrowColour = OptionValue<typeof LAUNCH_EYEBROW_COLOURS>;
export type LaunchTextSize = OptionValue<typeof LAUNCH_TEXT_SIZES>;
export type LaunchPhoneTitleSize = OptionValue<typeof LAUNCH_PHONE_TITLE_SIZES>;
export type LaunchButtonStyle = OptionValue<typeof LAUNCH_BUTTON_STYLES>;
export type LaunchMediaType = OptionValue<typeof LAUNCH_MEDIA_TYPES>;
export type LaunchUpdatesLayout = OptionValue<typeof LAUNCH_UPDATES_LAYOUTS>;
export type LaunchGroupIcon = OptionValue<typeof LAUNCH_GROUP_ICONS>;
export type LaunchReportsSpace = OptionValue<typeof LAUNCH_REPORTS_SPACES>;

/** Unset or unknown values fall back, so old or partial data still renders. */
export function resolveOption<T extends readonly { value: string }[]>(
  options: T,
  raw: string | null | undefined,
  fallback: OptionValue<T>,
): OptionValue<T> {
  return options.some((option) => option.value === raw) ? (raw as OptionValue<T>) : fallback;
}

export function resolveGroupIcon(raw: string | null | undefined): LaunchGroupIcon | undefined {
  return LAUNCH_GROUP_ICONS.find((option) => option.value === raw)?.value;
}
