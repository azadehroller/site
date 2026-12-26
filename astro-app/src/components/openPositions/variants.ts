export * from './options';

import type { BlockLink } from '../foundation/blockLink';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { StandaloneTwoColumnPadding } from '../standaloneTwoColumn/options';

export interface OpenPositionsTab {
  _key?: string;
  label?: string;
  /** Greenhouse department names. */
  departments?: string[] | null;
  text?: string;
  image?: StandaloneTwoColumnImage | null;
}

export interface OpenPositionsProps {
  _type?: 'openPositionsBlock';
  _key?: string;
  anchorId?: string;
  heading?: string;
  /** Beside the "All" tab. */
  text?: string;
  link?: BlockLink | null;
  boardToken?: string;
  jobsPerTab?: number;
  tabs?: OpenPositionsTab[] | null;
  paddingTop?: StandaloneTwoColumnPadding;
  paddingBottom?: StandaloneTwoColumnPadding;
  documentId?: string;
  documentType?: string;
}
