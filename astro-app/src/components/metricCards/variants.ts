export * from './options';

import type { BlockLink } from '../foundation/blockLink';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { MetricCardsPadding } from './options';

export interface MetricCardsCard {
  _key?: string;
  /** Background photo, always decorative. */
  image?: StandaloneTwoColumnImage | null;
  /** White customer logo; alt is the customer name. */
  logo?: StandaloneTwoColumnImage | null;
  /** Text, not a number, e.g. "+64%". */
  figure?: string;
  /** Bold line under the figure. */
  result?: string;
  detail?: string;
  link?: BlockLink | null;
}

export interface MetricCardsProps {
  _type?: 'metricCardsBlock';
  _key?: string;
  anchorId?: string;
  heading?: string;
  text?: string;
  cards?: MetricCardsCard[] | null;
  paddingTop?: MetricCardsPadding;
  paddingBottom?: MetricCardsPadding;
  documentId?: string;
  documentType?: string;
}
