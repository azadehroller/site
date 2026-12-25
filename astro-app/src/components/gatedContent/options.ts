/**
 * Single source of truth for the report page blocks: Gated Content, Report Hero
 * and Image Band. Read by the Astro components, the stories and the Sanity schemas.
 */
import { WEBINAR_HERO_H1, resolveOption, toSanityList } from '../webinar/options';

export { resolveOption, toSanityList };

/** Eyebrow colours of the live report pages. `dark`: made for dark backgrounds. */
export const REPORT_EYEBROW_COLORS = [
  { title: 'Red (#FF290C)', value: 'red', dark: false },
  { title: 'Purple (#603FF5), for light backgrounds', value: 'purple', dark: false },
  { title: 'Violet (#9079F8), for dark backgrounds', value: 'violet', dark: true },
  { title: 'Bright blue (#3A80F8), for dark backgrounds', value: 'brightBlue', dark: true },
  { title: 'Sky blue (#6BA0FA), for dark backgrounds', value: 'sky', dark: true },
  { title: 'Pale blue (#9DBFFB), for dark backgrounds', value: 'paleBlue', dark: true },
] as const;

/** Which line is the page's H1. Live differs per page. */
export const REPORT_H1 = WEBINAR_HERO_H1;

/**
 * split: short report pages. Text and cover left, form right, thin line between.
 * headingOnTop: /guest-experience-playbook and /gx-show-ebook. Heading across
 * the page, then cover and text left, form right, no line.
 * stacked: the form section of the long report pages. Text above a wide form.
 */
export const GATED_CONTENT_LAYOUTS = [
  { title: 'Side by side, with a thin line between', value: 'split' },
  { title: 'Heading on top, image and form below', value: 'headingOnTop' },
  { title: 'Form below the text, across the page', value: 'stacked' },
] as const;

/** Stacked layout only: the other two are always white, as on live. */
export const GATED_CONTENT_BACKGROUNDS = [
  { title: 'White', value: 'white', dark: false },
  { title: 'Light blue (#F5F8FF)', value: 'lightBlue', dark: false },
  { title: 'Dark blue (#011840)', value: 'darkBlue', dark: true },
  { title: 'Bright blue (#0960F6)', value: 'blue', dark: true },
] as const;

export const GATED_CONTENT_ALIGNMENTS = [
  { title: 'Left', value: 'start' },
  { title: 'Centre', value: 'center' },
] as const;

export const GATED_CONTENT_IMAGE_SIZES = [
  { title: 'Fill the column', value: 'column' },
  { title: 'Own size, centred', value: 'natural' },
] as const;

/** loose: 16px between items, as on live /2026-bowling-trends. */
export const GATED_CONTENT_LIST_SPACING = [
  { title: 'Tight', value: 'tight' },
  { title: 'Loose (space between items)', value: 'loose' },
] as const;

/** The button inside the form. Its text is set in HubSpot. */
export const GATED_CONTENT_SUBMIT_COLORS = [
  { title: 'Red', value: 'red' },
  { title: 'Blue', value: 'blue' },
  { title: 'Purple', value: 'purple' },
] as const;

export const GATED_CONTENT_SUBMIT_WIDTHS = [
  { title: 'As wide as its text', value: 'auto' },
  { title: 'Full width on phones only', value: 'phones' },
  { title: 'Full width', value: 'full' },
] as const;

export const GATED_CONTENT_FORM_WIDTHS = [
  { title: 'Full', value: 'full' },
  { title: 'Narrow (500px)', value: 'narrow' },
] as const;

export const GATED_CONTENT_SPACE_ABOVE = [
  { title: 'Default (80px)', value: 'default' },
  { title: 'None (after a divider)', value: 'none' },
] as const;

export const GATED_CONTENT_SPACE_BELOW = [
  { title: 'Default (80px)', value: 'default' },
  { title: 'Small (40px)', value: 'small' },
] as const;

/** What happens once a report form is sent. */
export const AFTER_SUBMIT_ACTIONS = [
  { title: 'As set in HubSpot', value: 'hubspot' },
  { title: 'Open a file or page', value: 'url' },
  { title: 'Show a message with a link', value: 'message' },
] as const;

export const GATED_CONTENT_DEFAULTS = {
  layout: 'split',
  eyebrowColor: 'red',
  h1: 'none',
  background: 'white',
  align: 'start',
  imageSize: 'column',
  listSpacing: 'tight',
  submitColor: 'red',
  submitWidth: 'auto',
  formWidth: 'full',
  spaceAbove: 'default',
  spaceBelow: 'default',
  afterSubmit: 'hubspot',
} as const;

export const GATED_CONTENT_LIMITS = { eyebrowMax: 80 } as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export type ReportEyebrowColor = OptionValue<typeof REPORT_EYEBROW_COLORS>;
export type ReportH1 = OptionValue<typeof REPORT_H1>;
export type GatedContentLayout = OptionValue<typeof GATED_CONTENT_LAYOUTS>;
export type GatedContentBackground = OptionValue<typeof GATED_CONTENT_BACKGROUNDS>;
export type GatedContentAlignment = OptionValue<typeof GATED_CONTENT_ALIGNMENTS>;
export type GatedContentImageSize = OptionValue<typeof GATED_CONTENT_IMAGE_SIZES>;
export type GatedContentListSpacing = OptionValue<typeof GATED_CONTENT_LIST_SPACING>;
export type GatedContentSubmitColor = OptionValue<typeof GATED_CONTENT_SUBMIT_COLORS>;
export type GatedContentSubmitWidth = OptionValue<typeof GATED_CONTENT_SUBMIT_WIDTHS>;
export type GatedContentFormWidth = OptionValue<typeof GATED_CONTENT_FORM_WIDTHS>;
export type GatedContentSpaceAbove = OptionValue<typeof GATED_CONTENT_SPACE_ABOVE>;
export type GatedContentSpaceBelow = OptionValue<typeof GATED_CONTENT_SPACE_BELOW>;
export type AfterSubmitAction = OptionValue<typeof AFTER_SUBMIT_ACTIONS>;
