export * from './options';

import type { BlockLink } from '../foundation/blockLink';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { PictureCardsHeadingLevel, PictureCardsHeadingSize, PictureCardsPadding, PictureCardsStyle } from './options';

export interface PictureCardsCard {
  _key?: string;
  /** Empty alt = decorative (the title already names the card). */
  image?: StandaloneTwoColumnImage | null;
  title?: string;
  text?: string;
  /** Offer style only: red button. */
  button?: BlockLink | null;
  /** Offer style only: text link beside the button. */
  link?: BlockLink | null;
}

export interface PictureCardsProps {
  _type?: 'pictureCardsBlock';
  _key?: string;
  anchorId?: string;
  heading?: string;
  /** Unset counts as 'normal'. */
  headingSize?: PictureCardsHeadingSize;
  /** Unset counts as 'h2'. */
  headingLevel?: PictureCardsHeadingLevel;
  text?: string;
  /** Blue button under the heading and text. */
  button?: BlockLink | null;
  cards?: PictureCardsCard[] | null;
  style?: PictureCardsStyle;
  paddingTop?: PictureCardsPadding;
  paddingBottom?: PictureCardsPadding;
  documentId?: string;
  documentType?: string;
}
