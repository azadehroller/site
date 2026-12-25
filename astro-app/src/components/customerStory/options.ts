/**
 * Options for the customer story blocks (/customers/stories/*). Read by the
 * Astro components, the stories and the Sanity schemas. These blocks are only
 * offered on Customer Story documents.
 */

/** What sits beside or under the closing text. */
export const STORY_CLOSING_ACTIONS = [
  { title: 'Button', value: 'button' },
  { title: 'HubSpot form', value: 'form' },
] as const;

export type StoryClosingAction = (typeof STORY_CLOSING_ACTIONS)[number]['value'];

export const STORY_CLOSING_DEFAULT_ACTION: StoryClosingAction = 'button';

export const STORY_LIMITS = {
  headingMax: 120,
  eyebrowMax: 60,
  galleryMin: 4,
  galleryMax: 16,
  chaptersMax: 8,
  resultsMax: 6,
  supportItemsMax: 3,
  supportStatsMax: 4,
} as const;
