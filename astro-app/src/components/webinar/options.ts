/**
 * Single source of truth for the webinar page blocks: Webinar Hero, People and
 * Form Section. Read by the Astro components, the stories and the Sanity schemas.
 */

/** `{ title, value }` lists for Sanity `options.list`. */
export function toSanityList<T extends readonly { title: string; value: string }[]>(
  options: T,
): { title: string; value: T[number]['value'] }[] {
  return options.map(({ title, value }) => ({ title, value }));
}

/**
 * The three heroes of the live webinar pages.
 * standard: /business-growth-webinar, /party-parent-webinar (heading 48px).
 * title: /self-service-experiences-webinar (small eyebrow, heading up to 64px).
 * lightStream: /from-airport-bowl-to-mega-city-webinar (logo lockup, heading
 * 64px, moving light trails behind the top; always dark blue).
 */
export const WEBINAR_HERO_DESIGNS = [
  { title: 'Standard (48px heading)', value: 'standard' },
  { title: 'Large title (up to 64px, small eyebrow)', value: 'title' },
  { title: 'Light stream (64px heading, moving light trails, dark blue)', value: 'lightStream' },
] as const;

export const WEBINAR_HERO_BACKGROUNDS = [
  { title: 'White', value: 'white', dark: false },
  { title: 'Dark blue (#011840)', value: 'darkBlue', dark: true },
  { title: 'Navy fading to near black', value: 'navyFade', dark: true },
] as const;

/** Which line is the page's H1. Live differs per page. */
export const WEBINAR_HERO_H1 = [
  { title: 'Heading', value: 'heading' },
  { title: 'Eyebrow (the heading becomes an H2)', value: 'eyebrow' },
  { title: 'None (the heading becomes an H2)', value: 'none' },
] as const;

/** Space under the hero. None lets an image touch the next section. */
export const WEBINAR_HERO_SPACE_BELOW = [
  { title: 'Default', value: 'default' },
  { title: 'None', value: 'none' },
] as const;

export const WEBINAR_VIDEO_MODES = [
  { title: 'Plays on the page', value: 'inline' },
  { title: 'Opens in a popup', value: 'popover' },
] as const;

export const FORM_BUTTON_ACTIONS = [
  { title: 'Open a form in a popup', value: 'form' },
  { title: 'Go to a link or a place on this page', value: 'link' },
] as const;

export const FORM_BUTTON_STYLES = [
  { title: 'Red', value: 'red' },
  { title: 'Blue', value: 'blue' },
] as const;

/** Everything the shared button can render. The extra colours are for the report pages. */
export const FORM_BUTTON_ALL_STYLES = [
  ...FORM_BUTTON_STYLES,
  { title: 'Pale blue', value: 'paleBlue' },
  { title: 'Purple', value: 'purple' },
  { title: 'Dark blue', value: 'ink' },
  { title: 'White', value: 'white' },
] as const;

/**
 * glow: line, group title, line; round photos in a glowing ring (dark blue).
 * softCards: red eyebrow, two pale blue cards on a light blue fade.
 * outlineCards: short line, title, white outlined cards (dark blue).
 */
export const PEOPLE_DESIGNS = [
  { title: 'Glowing photos with titled groups (dark blue)', value: 'glow' },
  { title: 'Soft cards (light blue)', value: 'softCards' },
  { title: 'Outlined cards (dark blue)', value: 'outlineCards' },
] as const;

export const WEBINAR_DEFAULTS = {
  heroDesign: 'standard',
  heroBackground: 'darkBlue',
  heroH1: 'heading',
  heroSpaceBelow: 'default',
  videoMode: 'inline',
  buttonAction: 'form',
  buttonStyle: 'red',
  peopleDesign: 'glow',
} as const;

export const WEBINAR_LIMITS = {
  eyebrowMax: 60,
  groupsMax: 4,
  peopleMax: 12,
} as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export type WebinarHeroDesign = OptionValue<typeof WEBINAR_HERO_DESIGNS>;
export type WebinarHeroBackground = OptionValue<typeof WEBINAR_HERO_BACKGROUNDS>;
export type WebinarHeroH1 = OptionValue<typeof WEBINAR_HERO_H1>;
export type WebinarHeroSpaceBelow = OptionValue<typeof WEBINAR_HERO_SPACE_BELOW>;
export type WebinarVideoMode = OptionValue<typeof WEBINAR_VIDEO_MODES>;
export type FormButtonAction = OptionValue<typeof FORM_BUTTON_ACTIONS>;
export type FormButtonStyle = OptionValue<typeof FORM_BUTTON_ALL_STYLES>;
export type PeopleDesign = OptionValue<typeof PEOPLE_DESIGNS>;

/** The stored value when it is a known option, otherwise the fallback. */
export function resolveOption<T extends readonly { value: string }[]>(
  options: T,
  raw: string | undefined,
  fallback: OptionValue<T>,
): OptionValue<T> {
  return options.some((option) => option.value === raw) ? (raw as OptionValue<T>) : fallback;
}
