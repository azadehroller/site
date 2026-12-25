/**
 * Single source of truth for the Image Band options. Read by the Astro
 * component, the stories and the Sanity schema.
 */
import { resolveOption, toSanityList } from '../gatedContent/options';

export { resolveOption, toSanityList };

/** Shows through transparent images and in the space below. */
export const IMAGE_BAND_BACKGROUNDS = [
  { title: 'White', value: 'white' },
  { title: 'Light blue (#F5F8FF)', value: 'lightBlue' },
  { title: 'Dark blue (#011840)', value: 'darkBlue' },
  { title: 'Bright blue (#0960F6)', value: 'blue' },
] as const;

export const IMAGE_BAND_SPACE_BELOW = [
  { title: 'None', value: 'none' },
  { title: 'Default (80px)', value: 'default' },
] as const;

/** What happens on screens narrower than 1440px. */
export const IMAGE_BAND_FITS = [
  { title: 'Shrink the whole image', value: 'shrink' },
  { title: 'Keep its size and cut the sides', value: 'crop' },
] as const;

export const IMAGE_BAND_DEFAULTS = { background: 'white', spaceBelow: 'none', fit: 'shrink' } as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export type ImageBandBackground = OptionValue<typeof IMAGE_BAND_BACKGROUNDS>;
export type ImageBandSpaceBelow = OptionValue<typeof IMAGE_BAND_SPACE_BELOW>;
export type ImageBandFit = OptionValue<typeof IMAGE_BAND_FITS>;
