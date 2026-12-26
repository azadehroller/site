/** Options of the Photo Strip. Used by the block and by the Studio schema. */
export const PHOTO_STRIP_BACKGROUNDS = [
  { title: 'White', value: 'white' },
  { title: 'Dark blue (#011840)', value: 'darkBlue' },
] as const;

export type PhotoStripBackground = (typeof PHOTO_STRIP_BACKGROUNDS)[number]['value'];

export const PHOTO_STRIP_LIMITS = { min: 4, max: 12 } as const;
