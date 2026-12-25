export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type { ReportEyebrowColor, ReportH1 } from '../gatedContent/options';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { FormButton } from '../webinar/variants';
import type { ReportHeroBackground, ReportHeroHeadingSize, ReportHeroImagePosition } from './options';

export interface ReportHeroProps {
  _type?: 'reportHeroBlock';
  _key?: string;
  eyebrow?: string;
  eyebrowColor?: ReportEyebrowColor;
  heading?: string;
  headingSize?: ReportHeroHeadingSize;
  h1?: ReportH1;
  body?: PortableTextBlock[];
  button?: FormButton | null;
  /** Under the button. */
  image?: StandaloneTwoColumnImage | null;
  imagePosition?: ReportHeroImagePosition;
  /** Decorative, behind the text (white and dark blue backgrounds). */
  backgroundImage?: StandaloneTwoColumnImage | null;
  /** Moving row of pictures (cardsGlow background only). */
  cards?: (StandaloneTwoColumnImage & { _key?: string })[] | null;
  background?: ReportHeroBackground;
  documentId?: string;
  documentType?: string;
}
