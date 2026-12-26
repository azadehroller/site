/**
 * Options and limits for the blocks that only landing pages can use (the
 * yearly roll-ups and /loyalty-matters). Used by the blocks and by the Studio
 * schemas.
 */
export const LANDING_BLOCK_LIMITS = {
  eyebrowMax: 60,
  headingMax: 120,
  features: { min: 6, max: 24 },
  imageCards: { min: 1, max: 10 },
  storyStats: { min: 2, max: 4 },
  badges: 3,
} as const;

export const MONTHLY_FEATURES_LOOKS = [
  { title: 'Blue to red, white text (2023, 2024)', value: 'gradient' },
  { title: 'White, navy month names (2025)', value: 'light' },
] as const;
export type MonthlyFeaturesLook = (typeof MONTHLY_FEATURES_LOOKS)[number]['value'];

export const IMAGE_CARD_COLUMNS = [
  { title: 'Left', value: 'left' },
  { title: 'Right', value: 'right' },
  { title: 'Full width', value: 'full' },
] as const;
export type ImageCardColumn = (typeof IMAGE_CARD_COLUMNS)[number]['value'];

export const STORY_STATS_BACKGROUNDS = [
  { title: 'Light blue', value: 'lightBlue' },
  { title: 'White', value: 'white' },
] as const;
export type StoryStatsBackground = (typeof STORY_STATS_BACKGROUNDS)[number]['value'];

export const ROLLUP_BAND_BACKGROUNDS = [
  { title: 'Pale blue', value: 'paleBlue' },
  { title: 'Light blue', value: 'lightBlue' },
  { title: 'Soft blue', value: 'softBlue' },
  { title: 'Dark blue, white text', value: 'darkBlue' },
] as const;
export type RollupBandBackground = (typeof ROLLUP_BAND_BACKGROUNDS)[number]['value'];

export const ROLLUP_BAND_BUTTON_COLOURS = [
  { title: 'Red', value: 'red' },
  { title: 'Navy', value: 'navy' },
] as const;
export type RollupBandButtonColour = (typeof ROLLUP_BAND_BUTTON_COLOURS)[number]['value'];

export const HEADING_LEVELS = [
  { title: 'H1 (page title)', value: 'h1' },
  { title: 'H2', value: 'h2' },
] as const;
export type LandingHeadingLevel = (typeof HEADING_LEVELS)[number]['value'];

/** Shown by the booking calendar while and after Calendly loads. */
export const BOOKING_CALENDAR_MESSAGES = {
  loading: 'Loading availability...',
  failed: 'The calendar could not load here.',
  fallbackLink: 'Open the calendar in a new tab',
} as const;

/** The value when it is one of the options, otherwise the first option. */
export function resolveOption<T extends string>(
  options: readonly { readonly value: T }[],
  value: string | null | undefined,
): T {
  return options.find((option) => option.value === value)?.value ?? options[0].value;
}
