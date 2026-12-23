export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  LogoCarouselAlignment,
  LogoCarouselBackground,
  LogoCarouselHeadingLevel,
  LogoCarouselLogoColour,
  LogoCarouselLogoRegion,
  LogoCarouselPadding,
  LogoCarouselRegionMode,
  LogoCarouselStyle,
  LogoCarouselTextColor,
  LogoCarouselTheme,
} from './options';

export interface LogoCarouselLogo {
  _key?: string;
  /** Company name, used as the image's alt text. */
  alt?: string;
  image?: StandaloneTwoColumnImage;
}

/** The referenced global Logo Set document, projected (see queries/logoCarousel.ts). */
export interface LogoCarouselLogoSet {
  _id?: string;
  _type?: string;
  /** The global document's own title; used when the block has no heading. */
  title?: string;
  logos?: Partial<Record<LogoCarouselLogoRegion, LogoCarouselLogo[] | null>>;
}

export interface LogoCarouselProps {
  _type?: 'logoCarousel';
  _key?: string;
  theme?: LogoCarouselTheme;
  background?: LogoCarouselBackground;
  textColor?: LogoCarouselTextColor;
  paddingTop?: LogoCarouselPadding;
  paddingBottom?: LogoCarouselPadding;
  alignment?: LogoCarouselAlignment;
  region?: LogoCarouselRegionMode;
  /** Original artwork (default) or dark silhouettes on the light theme. */
  logoColour?: LogoCarouselLogoColour;
  /** Homepage (default) or feature-page sizing. */
  style?: LogoCarouselStyle;
  /** 32px more side space from 768px (live industry sub-pages). */
  inset?: boolean;
  heading?: {
    text?: string;
    level?: LogoCarouselHeadingLevel;
  };
  logoSet?: LogoCarouselLogoSet | null;
  documentId?: string;
  documentType?: string;
}
