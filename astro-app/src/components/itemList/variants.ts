export * from './options';

import type { BlockLink } from '../foundation/blockLink';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { ItemListLayout, ItemListPadding } from './options';

export interface ItemListItem {
  _key?: string;
  /** Icons, media and columns layouts. Always decorative: the title names the item. */
  icon?: StandaloneTwoColumnImage | null;
  title?: string;
  text?: string;
  /** Split layout only. */
  link?: BlockLink | null;
}

export interface ItemListProps {
  _type?: 'itemListBlock';
  _key?: string;
  layout?: ItemListLayout;
  eyebrow?: string;
  heading?: string;
  text?: string;
  items?: ItemListItem[] | null;
  /** Media (arrow link) and columns (red button): under the items. */
  link?: BlockLink | null;
  /** Media: picture beside the text. */
  image?: StandaloneTwoColumnImage | null;
  /** Tiers: decorative background. */
  backgroundImage?: StandaloneTwoColumnImage | null;
  paddingTop?: ItemListPadding;
  paddingBottom?: ItemListPadding;
  documentId?: string;
  documentType?: string;
}
