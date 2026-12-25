export * from './options';

import type { BlockLink } from '../foundation/blockLink';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { StandaloneTwoColumnPadding } from '../standaloneTwoColumn/options';

export interface ContentTab {
  _key?: string;
  label?: string;
  heading?: string;
  text?: string;
  link?: BlockLink | null;
  /** One image fills the column; several become animated cards. */
  images?: (StandaloneTwoColumnImage & { _key?: string })[] | null;
}

export interface ContentTabsProps {
  _type?: 'contentTabsBlock';
  _key?: string;
  /** Names the row of tabs for screen readers. */
  label?: string;
  tabs?: ContentTab[] | null;
  paddingTop?: StandaloneTwoColumnPadding;
  paddingBottom?: StandaloneTwoColumnPadding;
  documentId?: string;
  documentType?: string;
}
