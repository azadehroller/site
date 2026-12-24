export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { GuideGroupsPadding, GuideGroupsType } from './options';

export interface GuideGroupsGuide {
  _key?: string;
  /** Short line above the title, on the image. */
  eyebrow?: string;
  title?: string;
  excerpt?: string;
  /** Decorative (the title is on top of it): always rendered with empty alt. */
  image?: StandaloneTwoColumnImage | null;
  /** Full URL or site path. */
  href?: string;
}

export interface GuideGroupsGroup {
  _key?: string;
  /** Tab name, also the eyebrow of the card. */
  label?: string;
  headline?: string;
  text?: PortableTextBlock[] | null;
  /** Decorative: always rendered with empty alt. */
  icon?: StandaloneTwoColumnImage | null;
  guideType?: GuideGroupsType;
  guides?: GuideGroupsGuide[] | null;
}

export interface GuideGroupsProps {
  _type?: 'guideGroupsBlock';
  _key?: string;
  groups?: GuideGroupsGroup[] | null;
  paddingTop?: GuideGroupsPadding;
  paddingBottom?: GuideGroupsPadding;
  documentId?: string;
  documentType?: string;
}
