export * from './options';

import type { BlockLink } from '../foundation/blockLink';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { EventsListPadding, EventsListRegion } from './options';

export interface EventsListEvent {
  _key?: string;
  title?: string;
  /** As shown, e.g. "Nov 16, 9:00 AM EST". */
  date?: string;
  region?: EventsListRegion;
  link?: BlockLink | null;
}

export interface EventsListProps {
  _type?: 'eventsListBlock';
  _key?: string;
  anchorId?: string;
  image?: StandaloneTwoColumnImage | null;
  heading?: string;
  text?: string;
  events?: EventsListEvent[] | null;
  showFilter?: boolean;
  paddingTop?: EventsListPadding;
  paddingBottom?: EventsListPadding;
  documentId?: string;
  documentType?: string;
}
