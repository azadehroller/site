import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';

/** Icons a customer fact can carry (live interactive-summary module). */
export const STORY_SUMMARY_FACT_ICONS = [
  { title: 'Globe', value: 'globe' },
  { title: 'Venue', value: 'venue' },
  { title: 'Location pin', value: 'pin' },
] as const;

export type StorySummaryFactIcon = (typeof STORY_SUMMARY_FACT_ICONS)[number]['value'];

export interface StorySummaryProps {
  _type?: 'storySummary';
  _key?: string;
  label?: string;
  /** An empty line starts a new paragraph. */
  summary?: string;
  highlights?: { _key?: string; figure?: string; text?: string }[] | null;
  facts?: { _key?: string; label?: string; value?: string; icon?: StorySummaryFactIcon }[] | null;
  logo?: StandaloneTwoColumnImage | null;
  logoAlt?: string;
  decorative?: boolean;
  customerHeading?: string;
  customerDescription?: string;
  /** Name in the description that links to the customer's website. */
  customerLinkText?: string;
  customerUrl?: string;
  jumpLinks?: { _key?: string; label?: string; anchorId?: string }[] | null;
  /** Set in code, not in Sanity: world map lines behind the section from 1024px. */
  mapBackground?: boolean;
  documentId?: string;
  documentType?: string;
}
