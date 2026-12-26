/**
 * Single source of truth for the page-level Testimonial Carousel options.
 *
 * Read by the Astro components, the Storybook fixtures and the Sanity schema.
 * The cards come from a global `testimonialCarousel` document; these options
 * belong to the block on the page.
 */
export const TESTIMONIAL_CAROUSEL_DESIGNS = [
  { title: 'Moving row (white cards)', value: 'loop' },
  { title: 'Customer stories (heading, blue cards, arrows)', value: 'stories' },
  { title: 'Quotes on navy (white cards, arrows)', value: 'quotes' },
] as const;

/** Look of the customer story cards. Unset is blue. */
export const TESTIMONIAL_STORIES_CARD_STYLES = [
  { title: 'Blue cards', value: 'blue' },
  { title: 'White cards with a blue outline', value: 'outlined' },
] as const;

/** Background of the moving row. Unset runs light to darker, top to bottom. */
export const TESTIMONIAL_LOOP_BACKGROUNDS = [
  { title: 'Top to bottom', value: 'down' },
  { title: 'Left to right', value: 'across' },
] as const;

/** Behind the moving row on landing pages. Unset is the gradient, as on every other page. */
export const TESTIMONIAL_CAROUSEL_BACKGROUNDS = [
  { title: 'Light blue gradient', value: 'gradient' },
  { title: 'Light blue', value: 'lightBlue' },
  { title: 'White', value: 'white' },
] as const;
export type TestimonialCarouselBackground = (typeof TESTIMONIAL_CAROUSEL_BACKGROUNDS)[number]['value'];

/** Space above the customer stories. Unset is none, as on live after a white section. */
export const TESTIMONIAL_STORIES_PADDING_TOPS = [
  { title: 'None', value: 'none' },
  { title: 'Default (after a coloured section)', value: 'default' },
] as const;

/** Editor limits, shared by schema validation and the component. */
export const TESTIMONIAL_CAROUSEL_LIMITS = {
  headingMax: 80,
  closingTextMax: 80,
  closingLabelMax: 50,
} as const;

export const TESTIMONIAL_CAROUSEL_DEFAULTS = {
  design: 'loop',
} as const;

export const TESTIMONIAL_STORIES_LABELS = {
  link: 'Read the full story',
  quotesLink: 'Learn more',
  previous: 'Previous stories',
  next: 'Next stories',
} as const;

export type TestimonialCarouselDesign = (typeof TESTIMONIAL_CAROUSEL_DESIGNS)[number]['value'];

/** `{ title, value }` lists for Sanity `options.list`. */
export { toSanityList } from '../standaloneTwoColumn/options';

/** Unset or unknown: the moving row, as every block before this option. */
export const resolveTestimonialCarouselDesign = (value: string | null | undefined): TestimonialCarouselDesign =>
  TESTIMONIAL_CAROUSEL_DESIGNS.some((option) => option.value === value)
    ? (value as TestimonialCarouselDesign)
    : TESTIMONIAL_CAROUSEL_DEFAULTS.design;
