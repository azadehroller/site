/**
 * Single source of truth for Logo Carousel options.
 *
 * The Astro component, Storybook stories, and the Sanity schema all read
 * these lists. Theme, background, text colour and section spacing reuse the
 * Standalone Two Column lists (same constrained palette and spacing steps as
 * the other homepage sections, and the Studio theme-aware inputs work as-is).
 *
 * Logos come from a global Logo Set document (`logoSetGlobal`), which keeps one
 * list per sales region. `region: 'auto'` picks the visitor's region from their
 * country (see utils/geo.ts); a fixed region shows that list to everyone.
 */
import {
  STANDALONE_TWO_COLUMN_SECTION_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_PADDINGS,
  STANDALONE_TWO_COLUMN_TEXT_COLORS,
  STANDALONE_TWO_COLUMN_THEMES,
  isStandaloneTwoColumnDarkTheme,
  resolveStandaloneTwoColumnSectionBackground,
  resolveStandaloneTwoColumnPadding,
  resolveStandaloneTwoColumnTextColor,
  resolveStandaloneTwoColumnTheme,
  toSanityList,
  type StandaloneTwoColumnSectionBackground,
  type StandaloneTwoColumnPadding,
  type StandaloneTwoColumnTextColor,
  type StandaloneTwoColumnTheme,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const LOGO_CAROUSEL_THEMES = STANDALONE_TWO_COLUMN_THEMES;
export const LOGO_CAROUSEL_BACKGROUNDS = STANDALONE_TWO_COLUMN_SECTION_BACKGROUNDS;
export const LOGO_CAROUSEL_TEXT_COLORS = STANDALONE_TWO_COLUMN_TEXT_COLORS;
export const LOGO_CAROUSEL_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/** The regional lists on a `logoSetGlobal` document, in the HubSpot module's order. */
export const LOGO_CAROUSEL_LOGO_REGIONS = [
  { title: 'AMER', value: 'amer', field: 'amerLogos' },
  { title: 'APAC', value: 'apac', field: 'apacLogos' },
  { title: 'EMEA', value: 'emea', field: 'emeaLogos' },
  { title: 'UK', value: 'uk', field: 'ukLogos' },
] as const;

/** Which regional list to show. */
export const LOGO_CAROUSEL_REGION_MODES = [
  { title: "Visitor's region (by country)", value: 'auto' },
  { title: 'Always AMER', value: 'amer' },
  { title: 'Always APAC', value: 'apac' },
  { title: 'Always EMEA', value: 'emea' },
  { title: 'Always UK', value: 'uk' },
] as const;

/** Outline level of the heading. No H1: a logo wall never opens the page. */
export const LOGO_CAROUSEL_HEADING_LEVELS = [
  { title: 'H2', value: 'h2' },
  { title: 'H3', value: 'h3' },
] as const;

export const LOGO_CAROUSEL_ALIGNMENTS = [
  { title: 'Left', value: 'left' },
  { title: 'Centre', value: 'center' },
] as const;

/**
 * How the logos are drawn. Original shows the uploaded artwork as it is
 * (live). One colour turns every logo into a dark silhouette on the light
 * theme, for logo artwork made for dark backgrounds (white wordmarks); it has
 * no effect on the dark theme.
 */
export const LOGO_CAROUSEL_LOGO_COLOURS = [
  { title: 'Original colours', value: 'original' },
  { title: 'One colour (dark silhouettes, light theme only)', value: 'mono' },
] as const;

/**
 * Sizing of the heading and logo row. Homepage is the live homepage module;
 * Feature page is the same module as it sits under the live feature-page
 * heroes: semi-bold heading, 48px down to the logos, 16px between logos and
 * a 150px logo slot on phones.
 */
export const LOGO_CAROUSEL_STYLES = [
  { title: 'Homepage', value: 'default' },
  { title: 'Feature page', value: 'feature' },
  { title: 'Event page', value: 'event' },
] as const;

export const LOGO_CAROUSEL_LIMITS = {
  headingMax: 90,
} as const;

export const LOGO_CAROUSEL_DEFAULTS = {
  theme: 'dark',
  background: 'navy',
  textColor: 'white',
  padding: 'default',
  headingLevel: 'h2',
  alignment: 'left',
  regionMode: 'auto',
  logoColour: 'original',
  style: 'default',
  /**
   * Shown when the country is unknown, not in the country list, or its
   * region has no logos. Open question: HubSpot's module effectively lands
   * on UK in that case (see report); AMER matches the old Astro LogoSet.
   */
  fallbackRegion: 'amer',
  /** Live heading on roller.software (December 2026). */
  headingText: 'Trusted by over 3,500+ venues worldwide',
} as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export type LogoCarouselTheme = StandaloneTwoColumnTheme;
export type LogoCarouselBackground = StandaloneTwoColumnSectionBackground;
export type LogoCarouselTextColor = StandaloneTwoColumnTextColor;
export type LogoCarouselPadding = StandaloneTwoColumnPadding;
export type LogoCarouselLogoRegion = OptionValue<typeof LOGO_CAROUSEL_LOGO_REGIONS>;
export type LogoCarouselRegionMode = OptionValue<typeof LOGO_CAROUSEL_REGION_MODES>;
export type LogoCarouselLogoColour = OptionValue<typeof LOGO_CAROUSEL_LOGO_COLOURS>;
export type LogoCarouselStyle = OptionValue<typeof LOGO_CAROUSEL_STYLES>;
export type LogoCarouselHeadingLevel = OptionValue<typeof LOGO_CAROUSEL_HEADING_LEVELS>;
export type LogoCarouselAlignment = OptionValue<typeof LOGO_CAROUSEL_ALIGNMENTS>;

function resolveOption<T extends readonly { value: string }[]>(
  options: T,
  raw: string | undefined,
  fallback: T[number]['value'],
): T[number]['value'] {
  return options.some((option) => option.value === raw) ? (raw as T[number]['value']) : fallback;
}

export const resolveLogoCarouselTheme = resolveStandaloneTwoColumnTheme;
export const resolveLogoCarouselBackground = resolveStandaloneTwoColumnSectionBackground;
export const resolveLogoCarouselTextColor = resolveStandaloneTwoColumnTextColor;
export const resolveLogoCarouselPadding = resolveStandaloneTwoColumnPadding;
export const isLogoCarouselDarkTheme = isStandaloneTwoColumnDarkTheme;

export function resolveLogoCarouselHeadingLevel(raw: string | undefined): LogoCarouselHeadingLevel {
  return resolveOption(LOGO_CAROUSEL_HEADING_LEVELS, raw, LOGO_CAROUSEL_DEFAULTS.headingLevel);
}

export function resolveLogoCarouselAlignment(raw: string | undefined): LogoCarouselAlignment {
  return resolveOption(LOGO_CAROUSEL_ALIGNMENTS, raw, LOGO_CAROUSEL_DEFAULTS.alignment);
}

export function resolveLogoCarouselRegionMode(raw: string | undefined): LogoCarouselRegionMode {
  return resolveOption(LOGO_CAROUSEL_REGION_MODES, raw, LOGO_CAROUSEL_DEFAULTS.regionMode);
}

export function resolveLogoCarouselLogoColour(raw: string | undefined): LogoCarouselLogoColour {
  return resolveOption(LOGO_CAROUSEL_LOGO_COLOURS, raw, LOGO_CAROUSEL_DEFAULTS.logoColour);
}

export function resolveLogoCarouselStyle(raw: string | undefined): LogoCarouselStyle {
  return resolveOption(LOGO_CAROUSEL_STYLES, raw, LOGO_CAROUSEL_DEFAULTS.style);
}

/** Geo region (`AMER`, `UK`, `UNKNOWN`…) to a logo list, if there is one. */
export function logoRegionFromGeo(region: string | undefined): LogoCarouselLogoRegion | undefined {
  const value = region?.toLowerCase();
  return LOGO_CAROUSEL_LOGO_REGIONS.find((option) => option.value === value)?.value;
}

/**
 * True when a section shows the visitor's regional logos, i.e. the page HTML
 * differs per country and the page must call `markResponseVariesByGeo`.
 */
export function logoCarouselUsesVisitorRegion(
  section: unknown,
  /** Strips preview stega from the stored value (pass `cleanStega`). */
  clean: (value: unknown) => string,
): boolean {
  if (!section || typeof section !== 'object') return false;
  const block = section as { _type?: unknown; region?: unknown };
  if (block._type !== 'logoCarousel') return false;
  return resolveLogoCarouselRegionMode(clean(block.region)) === 'auto';
}
