/**
 * Single source of truth for the Report Hero options. Read by the Astro
 * component, the stories and the Sanity schema.
 */
import { REPORT_EYEBROW_COLORS, REPORT_H1, resolveOption, toSanityList } from '../gatedContent/options';

export { REPORT_EYEBROW_COLORS, REPORT_H1, resolveOption, toSanityList };

/**
 * The backgrounds of the long report pages on live.
 * blueGlow: /2026-benchmark-report (drifting smoke).
 * risingGlow: /2026-pulse-report (blue, lilac and violet circles rising from below).
 * cardsGlow: /2027-benchmark-report (blue glow behind the picture cards).
 */
export const REPORT_HERO_BACKGROUNDS = [
  { title: 'White', value: 'white', dark: false },
  { title: 'Navy gradient (2025 benchmark)', value: 'navyGradient', dark: true },
  { title: 'Dark blue (#011840), tall, for a background picture (2025 pulse)', value: 'darkBlue', dark: true },
  { title: 'Blue glow with drifting smoke (2026 benchmark)', value: 'blueGlow', dark: true },
  { title: 'Rising blue and violet glow (2026 pulse)', value: 'risingGlow', dark: true },
  { title: 'Blue glow behind picture cards (2027 benchmark)', value: 'cardsGlow', dark: true },
] as const;

/** Sizes on wide screens; each has its own phone size, as on live. */
export const REPORT_HERO_HEADING_SIZES = [
  { title: '48px (28px on phones)', value: 'small' },
  { title: '48px (40px on phones)', value: 'medium' },
  { title: '58px, with a smaller eyebrow (36px on phones)', value: 'large' },
  { title: '64px (40px on phones)', value: 'xLarge' },
] as const;

/** Where the picture under the button ends. */
export const REPORT_HERO_IMAGE_POSITIONS = [
  { title: 'Space below it', value: 'spaced' },
  { title: 'Touches the bottom of the hero', value: 'flush' },
] as const;

export const REPORT_HERO_DEFAULTS = {
  background: 'navyGradient',
  headingSize: 'medium',
  eyebrowColor: 'red',
  h1: 'heading',
  imagePosition: 'spaced',
} as const;

export const REPORT_HERO_LIMITS = { eyebrowMax: 80, cardsMin: 4, cardsMax: 10 } as const;

/** Live card: 304 x 340, 32px apart. */
export const REPORT_HERO_CARD = { width: 304, height: 340, gap: 32 } as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export type ReportHeroBackground = OptionValue<typeof REPORT_HERO_BACKGROUNDS>;
export type ReportHeroHeadingSize = OptionValue<typeof REPORT_HERO_HEADING_SIZES>;
export type ReportHeroImagePosition = OptionValue<typeof REPORT_HERO_IMAGE_POSITIONS>;
