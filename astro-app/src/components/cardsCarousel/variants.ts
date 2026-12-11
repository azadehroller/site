export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  CardsCarouselBackground,
  CardsCarouselEyebrowColor,
  CardsCarouselHeadingLevel,
  CardsCarouselPadding,
  CardsCarouselTextColor,
  CardsCarouselTheme,
} from './options';

/** Same shape as the Standalone Two Column image, so the responsive image helper works for both. */
export type CardsCarouselImage = StandaloneTwoColumnImage;

export interface CardsCarouselLink {
  href?: string;
  openInNewTab?: boolean;
  noFollow?: boolean;
}

export interface CardsCarouselCard {
  _key?: string;
  image?: CardsCarouselImage;
  title?: string;
  text?: string;
  linkLabel?: string;
  link?: CardsCarouselLink;
}

export interface CardsCarouselProps {
  _type?: 'cardsCarousel';
  _key?: string;
  theme?: CardsCarouselTheme;
  background?: CardsCarouselBackground;
  textColor?: CardsCarouselTextColor;
  paddingTop?: CardsCarouselPadding;
  paddingBottom?: CardsCarouselPadding;
  eyebrow?: {
    text?: string;
    color?: CardsCarouselEyebrowColor;
  };
  heading?: {
    text?: string;
    level?: CardsCarouselHeadingLevel;
  };
  cards?: CardsCarouselCard[];
  documentId?: string;
  documentType?: string;
}
