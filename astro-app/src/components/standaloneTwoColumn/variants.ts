export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type {
  StandaloneTwoColumnBackground,
  StandaloneTwoColumnBodySize,
  StandaloneTwoColumnButtonStyle,
  StandaloneTwoColumnEyebrowColor,
  StandaloneTwoColumnHeadingLevel,
  StandaloneTwoColumnHeadingSize,
  StandaloneTwoColumnImageLoading,
  StandaloneTwoColumnLayout,
  StandaloneTwoColumnMediaSide,
  StandaloneTwoColumnMediaType,
  StandaloneTwoColumnPadding,
  StandaloneTwoColumnRowMode,
  StandaloneTwoColumnStatPlacement,
  StandaloneTwoColumnTextColor,
  StandaloneTwoColumnTheme,
} from './options';

export interface StandaloneTwoColumnAsset {
  _id?: string;
  _ref?: string;
  url?: string;
  metadata?: {
    dimensions?: { width?: number; height?: number };
  };
}

export interface StandaloneTwoColumnImage {
  asset?: StandaloneTwoColumnAsset;
  alt?: string;
  crop?: { top?: number; bottom?: number; left?: number; right?: number };
  hotspot?: { x?: number; y?: number; width?: number; height?: number };
}

export interface StandaloneTwoColumnContentReference {
  _id?: string;
  _type?: string;
  title?: string;
  slug?: { current?: string };
}

export interface StandaloneTwoColumnButtonLink {
  urlType?: 'EXTERNAL' | 'EMAIL_ADDRESS' | 'CONTENT' | 'FILE';
  href?: string;
  contentReference?: StandaloneTwoColumnContentReference;
  openInNewTab?: boolean;
  noFollow?: boolean;
}

export interface StandaloneTwoColumnButton {
  _key?: string;
  label?: string;
  style?: StandaloneTwoColumnButtonStyle;
  link?: StandaloneTwoColumnButtonLink;
}

export interface StandaloneTwoColumnLoopItem {
  _key?: string;
  heading?: string;
  body?: string;
  image?: StandaloneTwoColumnImage;
}

export interface StandaloneTwoColumnProps {
  _type?: 'standaloneTwoColumnBlock';
  _key?: string;
  theme?: StandaloneTwoColumnTheme;
  background?: StandaloneTwoColumnBackground;
  textColor?: StandaloneTwoColumnTextColor;
  layout?: StandaloneTwoColumnLayout;
  rowMode?: StandaloneTwoColumnRowMode;
  paddingTop?: StandaloneTwoColumnPadding;
  paddingBottom?: StandaloneTwoColumnPadding;
  columnLoop?: StandaloneTwoColumnLoopItem[];
  mediaSide?: StandaloneTwoColumnMediaSide;
  mediaOnTopMobile?: boolean;
  mediaType?: StandaloneTwoColumnMediaType;
  image?: StandaloneTwoColumnImage;
  /** Optional art-directed image for viewports below 768px. Uses the main image alt. */
  mobileImage?: StandaloneTwoColumnImage;
  imageLoading?: StandaloneTwoColumnImageLoading;
  /** Soft drop shadow behind the image. Defaults to on (original block look). */
  imageShadow?: boolean;
  wistiaId?: string;
  posterImage?: StandaloneTwoColumnImage;
  stat?: {
    number?: string;
    label?: string;
    /** Regular-weight text after the bold label, e.g. "with ROLLER". */
    suffix?: string;
    placement?: StandaloneTwoColumnStatPlacement;
  };
  eyebrow?: {
    text?: string;
    color?: StandaloneTwoColumnEyebrowColor;
  };
  heading?: {
    text?: string;
    size?: StandaloneTwoColumnHeadingSize;
    level?: StandaloneTwoColumnHeadingLevel;
  };
  body?: PortableTextBlock[];
  bodySize?: StandaloneTwoColumnBodySize;
  quote?: {
    quoteText?: string;
    quoterName?: string;
    quoterPosition?: string;
    quoterLogo?: StandaloneTwoColumnImage;
  };
  buttons?: StandaloneTwoColumnButton[];
  documentId?: string;
  documentType?: string;
}
