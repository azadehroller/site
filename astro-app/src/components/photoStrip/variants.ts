export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { StandaloneTwoColumnPadding } from '../standaloneTwoColumn/options';
import type { PhotoStripBackground } from './options';

export interface PhotoStripPhoto extends StandaloneTwoColumnImage {
  _key?: string;
}

export interface PhotoStripProps {
  _type?: 'photoStripBlock';
  _key?: string;
  /** Names the list for screen readers. */
  label?: string;
  /** Unset is white. */
  background?: PhotoStripBackground;
  photos?: PhotoStripPhoto[] | null;
  paddingTop?: StandaloneTwoColumnPadding;
  paddingBottom?: StandaloneTwoColumnPadding;
  documentId?: string;
  documentType?: string;
}
