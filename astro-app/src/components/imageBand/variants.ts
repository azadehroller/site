export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { ImageBandBackground, ImageBandFit, ImageBandSpaceBelow } from './options';

export interface ImageBandProps {
  _type?: 'imageBandBlock';
  _key?: string;
  image?: StandaloneTwoColumnImage | null;
  /** Shown instead below 768px. */
  phoneImage?: StandaloneTwoColumnImage | null;
  fit?: ImageBandFit;
  background?: ImageBandBackground;
  spaceBelow?: ImageBandSpaceBelow;
  documentId?: string;
  documentType?: string;
}
