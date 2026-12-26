export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type { ConsensusDemoFields } from '../consensus/options';
import type {
  StandaloneTwoColumnBackground,
  StandaloneTwoColumnBackgroundPosition,
  StandaloneTwoColumnBackgroundSize,
  StandaloneTwoColumnButtonAction,
  StandaloneTwoColumnBodySize,
  StandaloneTwoColumnBodySpacing,
  StandaloneTwoColumnFigureStyle,
  StandaloneTwoColumnHeadingLevel,
  StandaloneTwoColumnHeadingSize,
  StandaloneTwoColumnHeadingWrap,
  StandaloneTwoColumnHeroSpacing,
  StandaloneTwoColumnImageLoading,
  StandaloneTwoColumnImageWidth,
  StandaloneTwoColumnLayout,
  StandaloneTwoColumnMediaSide,
  StandaloneTwoColumnMediaType,
  StandaloneTwoColumnPhoneMedia,
  StandaloneTwoColumnQuoteImageStyle,
  StandaloneTwoColumnQuoteLineColor,
  StandaloneTwoColumnQuotePlacement,
  StandaloneTwoColumnQuoteSize,
  StandaloneTwoColumnRowGap,
  StandaloneTwoColumnRowMode,
  StandaloneTwoColumnSectionButtonStyle,
  StandaloneTwoColumnSectionEyebrowColor,
  StandaloneTwoColumnSectionPadding,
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

export interface StandaloneTwoColumnButton extends ConsensusDemoFields {
  _key?: string;
  label?: string;
  style?: StandaloneTwoColumnSectionButtonStyle;
  /** Unset means a normal link. `wistia` opens the video in a popover, `consensus` the demo in a dialog. */
  action?: StandaloneTwoColumnButtonAction;
  wistiaId?: string;
  link?: StandaloneTwoColumnButtonLink;
}

/** Optional button centred on top of the image (live POS hero: "Take a tour of POS"). */
export interface StandaloneTwoColumnImageButton {
  label?: string;
  link?: StandaloneTwoColumnButtonLink;
}

export interface StandaloneTwoColumnReviewBadge {
  _key?: string;
  alt?: string;
  href?: string;
  openInNewTab?: boolean;
  image?: StandaloneTwoColumnImage;
}

/** Optional strip of review awards under the buttons: the global Review Badges set, or badges for this page only. */
export interface StandaloneTwoColumnReviewBadges {
  label?: string;
  badgeSet?: {
    _id?: string;
    _type?: string;
    badges?: StandaloneTwoColumnReviewBadge[];
  };
  /** Badges for this block only. When any has an image and a description, they replace the global set. */
  customBadges?: StandaloneTwoColumnReviewBadge[];
}

export interface StandaloneTwoColumnLoopItem {
  _key?: string;
  heading?: string;
  body?: string;
  image?: StandaloneTwoColumnImage;
}

/** One of the "Two figures": a short number with a line of text. */
export interface StandaloneTwoColumnFigure {
  _key?: string;
  value?: string;
  label?: string;
}

export interface StandaloneTwoColumnProps {
  _type?: 'standaloneTwoColumnBlock';
  _key?: string;
  theme?: StandaloneTwoColumnTheme;
  background?: StandaloneTwoColumnBackground;
  textColor?: StandaloneTwoColumnTextColor;
  /** Decorative image behind the section. Always two columns on top of it. */
  backgroundImage?: StandaloneTwoColumnImage;
  backgroundPosition?: StandaloneTwoColumnBackgroundPosition;
  backgroundSize?: StandaloneTwoColumnBackgroundSize;
  layout?: StandaloneTwoColumnLayout;
  /** Live industry sub-page hero spacing. Unset keeps the usual spacing. */
  heroSpacing?: StandaloneTwoColumnHeroSpacing;
  rowMode?: StandaloneTwoColumnRowMode;
  paddingTop?: StandaloneTwoColumnSectionPadding;
  paddingBottom?: StandaloneTwoColumnSectionPadding;
  /** Space between "More rows". Unset keeps the usual 80px. */
  rowGap?: StandaloneTwoColumnRowGap;
  /** Media edge to edge below 768px. Unset keeps it within the side padding. */
  phoneMedia?: StandaloneTwoColumnPhoneMedia;
  /** Buttons as wide as the text below 768px. Off by default. */
  fullWidthButtonsOnPhones?: boolean;
  columnLoop?: StandaloneTwoColumnLoopItem[];
  mediaSide?: StandaloneTwoColumnMediaSide;
  mediaOnTopMobile?: boolean;
  /** Hide the media column below 768px (text only on phones). Off by default. */
  hideMediaOnPhones?: boolean;
  mediaType?: StandaloneTwoColumnMediaType;
  image?: StandaloneTwoColumnImage;
  /** Optional art-directed image for viewports below 768px. Uses the main image alt. */
  mobileImage?: StandaloneTwoColumnImage;
  imageLoading?: StandaloneTwoColumnImageLoading;
  /** Fill the media column (default) or stop at 640px, centred. */
  imageWidth?: StandaloneTwoColumnImageWidth;
  /** Show the whole image centred in a square box. Off by default. */
  squareImage?: boolean;
  /** Soft drop shadow behind the image. Defaults to on (original block look). */
  imageShadow?: boolean;
  imageButton?: StandaloneTwoColumnImageButton;
  wistiaId?: string;
  posterImage?: StandaloneTwoColumnImage;
  /** Media type "figures": the higher number is drawn larger. */
  figureStyle?: StandaloneTwoColumnFigureStyle;
  figures?: StandaloneTwoColumnFigure[];
  stat?: {
    number?: string;
    label?: string;
    /** Regular-weight text after the bold label, e.g. "with ROLLER". */
    suffix?: string;
    placement?: StandaloneTwoColumnStatPlacement;
  };
  eyebrow?: {
    text?: string;
    color?: StandaloneTwoColumnSectionEyebrowColor;
  };
  heading?: {
    text?: string;
    size?: StandaloneTwoColumnHeadingSize;
    level?: StandaloneTwoColumnHeadingLevel;
    /** Balanced lines (default) or lines that fill the width. */
    wrap?: StandaloneTwoColumnHeadingWrap;
  };
  body?: PortableTextBlock[];
  bodySize?: StandaloneTwoColumnBodySize;
  /** Live report-page line and list spacing. Unset keeps the usual spacing. */
  bodySpacing?: StandaloneTwoColumnBodySpacing;
  quote?: {
    quoteText?: string;
    quoterName?: string;
    quoterPosition?: string;
    /** Customer logo, or the person's portrait (see imageStyle). */
    quoterLogo?: StandaloneTwoColumnImage;
    /** Logo beside the name (default) or a round portrait above the quote. */
    imageStyle?: StandaloneTwoColumnQuoteImageStyle;
    /** Under the text (default) or, without media, in the other column. */
    placement?: StandaloneTwoColumnQuotePlacement;
    /** Line beside the quote: red (default) or blue. */
    lineColor?: StandaloneTwoColumnQuoteLineColor;
    /** Quote text in 800 (live quote module "Bold" option). */
    bold?: boolean;
    /** Large: 18px with more space around it (live customer stories). */
    size?: StandaloneTwoColumnQuoteSize;
    /** Keep the logo beside the name on phones instead of wrapping. */
    logoBeside?: boolean;
  };
  /** Extra 32px side space for the text column on desktop (live hero cell padding). */
  textInset?: boolean;
  buttons?: StandaloneTwoColumnButton[];
  reviewBadges?: StandaloneTwoColumnReviewBadges;
  /** Extra rows that continue this block on the same background, theme and layout. */
  moreRows?: StandaloneTwoColumnRow[];
  /** Internal: set by the block when it renders a "More rows" item. */
  embedded?: boolean;
  /** Internal: Sanity path of the row being rendered (embedded only). */
  rowPath?: string;
  documentId?: string;
  documentType?: string;
}

/** A "More rows" item: the block's content fields only. Background, theme, text colour and layout come from the block. */
export type StandaloneTwoColumnRow = Pick<
  StandaloneTwoColumnProps,
  | '_key'
  | 'mediaSide'
  | 'mediaOnTopMobile'
  | 'hideMediaOnPhones'
  | 'mediaType'
  | 'image'
  | 'mobileImage'
  | 'imageLoading'
  | 'imageShadow'
  | 'imageWidth'
  | 'squareImage'
  | 'imageButton'
  | 'wistiaId'
  | 'posterImage'
  | 'figureStyle'
  | 'figures'
  | 'stat'
  | 'eyebrow'
  | 'heading'
  | 'body'
  | 'bodySize'
  | 'bodySpacing'
  | 'quote'
  | 'textInset'
  | 'buttons'
  | 'reviewBadges'
>;
