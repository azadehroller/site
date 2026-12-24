/**
 * Single source of truth for Feature Slider options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * The block matches the live roller.software feature-page slider (HubSpot
 * `features-horizontal-slider` module, on /features/pos,
 * guest-feedback-software, mobile-food-and-beverage-ordering and
 * multi-venue-management): eyebrow, H2 and text, then one wide image at a
 * time that crossfades every 5 seconds, with one tab per slide below it (a
 * progress bar, a red title, navy text and an arrow link). Clicking a tab
 * shows its image.
 *
 * The four live pages differ in three ways, offered here as constrained
 * choices: the section background (soft blue or white), the text size under
 * the heading (16px or 18px from 768px) and the space between the heading
 * and the image (24px or 72px).
 *
 * Section spacing reuses the Standalone Two Column steps (default, small,
 * none) so the block lines up with the feature rows around it.
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export const FEATURE_SLIDER_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/**
 * Section backgrounds seen on live. Soft blue is `--blue-95` (#EBF2FE, pos);
 * mobile-food-and-beverage-ordering and multi-venue-management use #EDF4FF,
 * which is within 2 points per channel and maps to the same option. Pale
 * blue (`--blue-96`) is that exact #EDF4FF, for the FEC ticketing sub-page.
 * guest-feedback-software has no row background (white). Light blue
 * (`--blue-99`, #F5F8FF) is the slider band on the live industry sub-pages.
 * Dark blue (`--primary-60`, #032663) is the live /solutions/enterprise and
 * /solutions/multi-venue band: white text, red tab titles.
 */
export const FEATURE_SLIDER_BACKGROUNDS = [
  { title: 'Soft blue (#EBF2FE)', value: 'softBlue' },
  { title: 'Pale blue (#EDF4FF)', value: 'paleBlue' },
  { title: 'Light blue (#F5F8FF)', value: 'lightBlue' },
  { title: 'White', value: 'white' },
  { title: 'Dark blue (#032663), white text', value: 'darkBlue' },
] as const;

/** Backgrounds that switch the block to white text, links and focus rings. */
const FEATURE_SLIDER_DARK_BACKGROUNDS: readonly string[] = ['darkBlue'];

/**
 * Size of the H2 and its eyebrow. Normal: live feature pages (48px, 28px on
 * phones; 18px eyebrow). Medium: live /solutions pages (40px, 26px on phones;
 * 16px eyebrow).
 */
export const FEATURE_SLIDER_HEADING_SIZES = [
  { title: 'Normal (48px)', value: 'normal' },
  { title: 'Medium (40px)', value: 'medium' },
] as const;

/** Text under the heading: live `text-base` (pos) or `text-lg` (guest-feedback-software). */
export const FEATURE_SLIDER_TEXT_SIZES = [
  { title: 'Normal (16px)', value: 'normal' },
  { title: 'Large (18px from tablet)', value: 'large' },
] as const;

/**
 * Space between the heading and the image. Live: 1.5rem module gap, plus a
 * 3rem slider margin on pos and guest-feedback-software (large) and none on
 * mobile-food-and-beverage-ordering and multi-venue-management (small);
 * 40px on the trampoline and wake park ticketing sub-pages (medium).
 */
export const FEATURE_SLIDER_SLIDES_GAPS = [
  { title: 'Small (24px)', value: 'small' },
  { title: 'Medium (40px)', value: 'medium' },
  { title: 'Large (72px)', value: 'large' },
] as const;

/** Editor limits, shared by schema validation and the component. */
export const FEATURE_SLIDER_LIMITS = {
  eyebrowMax: 60,
  headingMax: 90,
  /** Soft limit: longer text still renders. Live's longest is about 370 characters. */
  textRecommendedMax: 400,
  /** Live always has 3; the tab row is three columns on desktop. */
  slidesMin: 2,
  slidesMax: 3,
  slideTitleMax: 60,
  /** Soft limit: live's longest slide text is about 210 characters. */
  slideTextRecommendedMax: 240,
  linkLabelMax: 30,
} as const;

/** Live Swiper settings: 5 s per slide, 300 ms crossfade, loops. */
export const FEATURE_SLIDER_TIMING = {
  autoplayMs: 5000,
} as const;

/**
 * Screen-reader and keyboard strings. Not editor fields: the pause control is
 * a visible round button over the image (live has no pause control).
 */
export const FEATURE_SLIDER_LABELS = {
  pause: 'Pause the slideshow',
  play: 'Play the slideshow',
  slideOf: (position: number, total: number) => `${position} of ${total}`,
} as const;

export const FEATURE_SLIDER_DEFAULTS = {
  background: 'softBlue',
  headingSize: 'normal',
  textSize: 'large',
  slidesGap: 'large',
  paddingTop: 'default',
  paddingBottom: 'default',
} as const;

export type FeatureSliderBackground = OptionValue<typeof FEATURE_SLIDER_BACKGROUNDS>;
export type FeatureSliderHeadingSize = OptionValue<typeof FEATURE_SLIDER_HEADING_SIZES>;
export type FeatureSliderTextSize = OptionValue<typeof FEATURE_SLIDER_TEXT_SIZES>;
export type FeatureSliderSlidesGap = OptionValue<typeof FEATURE_SLIDER_SLIDES_GAPS>;
export type FeatureSliderPadding = StandaloneTwoColumnPadding;

function resolveOption<T extends readonly { value: string }[]>(
  list: T,
  value: string | null | undefined,
  fallback: OptionValue<T>,
): OptionValue<T> {
  return list.some((option) => option.value === value) ? (value as OptionValue<T>) : fallback;
}

export const resolveFeatureSliderBackground = (value: string | null | undefined): FeatureSliderBackground =>
  resolveOption(FEATURE_SLIDER_BACKGROUNDS, value, FEATURE_SLIDER_DEFAULTS.background);

export const isFeatureSliderDarkBackground = (background: FeatureSliderBackground): boolean =>
  FEATURE_SLIDER_DARK_BACKGROUNDS.includes(background);

export const resolveFeatureSliderHeadingSize = (value: string | null | undefined): FeatureSliderHeadingSize =>
  resolveOption(FEATURE_SLIDER_HEADING_SIZES, value, FEATURE_SLIDER_DEFAULTS.headingSize);

export const resolveFeatureSliderTextSize = (value: string | null | undefined): FeatureSliderTextSize =>
  resolveOption(FEATURE_SLIDER_TEXT_SIZES, value, FEATURE_SLIDER_DEFAULTS.textSize);

export const resolveFeatureSliderSlidesGap = (value: string | null | undefined): FeatureSliderSlidesGap =>
  resolveOption(FEATURE_SLIDER_SLIDES_GAPS, value, FEATURE_SLIDER_DEFAULTS.slidesGap);

export const resolveFeatureSliderPadding = resolveStandaloneTwoColumnPadding;
