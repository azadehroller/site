export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type {
  StandaloneTwoColumnBackgroundPosition,
  StandaloneTwoColumnBackgroundSize,
  StandaloneTwoColumnHeadingWrap,
  StandaloneTwoColumnPadding,
  StandaloneTwoColumnTextColor,
  StandaloneTwoColumnTheme,
} from '../standaloneTwoColumn/options';
import type {
  StandaloneTwoColumnButton,
  StandaloneTwoColumnImage,
} from '../standaloneTwoColumn/variants';
import type {
  StandaloneOneColumnAlignment,
  StandaloneOneColumnBackground,
  StandaloneOneColumnBodySize,
  StandaloneOneColumnEyebrowColor,
  StandaloneOneColumnBoxed,
  StandaloneOneColumnButtonPosition,
  StandaloneOneColumnFormLayout,
  StandaloneOneColumnHeadingLevel,
  StandaloneOneColumnHeadingSize,
  StandaloneOneColumnTextWidth,
  StandaloneOneColumnImagePosition,
  StandaloneOneColumnImageWidth,
} from './options';

/** The `hubspotForm` global the block references (resolved with `form->`). */
export interface StandaloneOneColumnHubspotForm {
  _id?: string;
  name?: string;
  portalId?: string;
  formId?: string;
  region?: string;
}

/** Same button object as the two-column block (link or Wistia popover). */
export type StandaloneOneColumnButton = StandaloneTwoColumnButton;

export interface StandaloneOneColumnProps {
  _type?: 'standaloneOneColumnBlock';
  _key?: string;
  /** Section id for in-page links, e.g. a hero button to the form. */
  anchorId?: string;
  theme?: StandaloneTwoColumnTheme;
  /** Two-column backgrounds plus the navy gradient (dark theme, hero). */
  background?: StandaloneOneColumnBackground;
  textColor?: StandaloneTwoColumnTextColor;
  /** Decorative image behind the section (CSS background, no alt text). */
  backgroundImage?: StandaloneTwoColumnImage;
  backgroundPosition?: StandaloneTwoColumnBackgroundPosition;
  backgroundSize?: StandaloneTwoColumnBackgroundSize;
  /** Centred (default) or left aligned. Centred also centres the buttons. */
  alignment?: StandaloneOneColumnAlignment;
  paddingTop?: StandaloneTwoColumnPadding;
  paddingBottom?: StandaloneTwoColumnPadding;
  eyebrow?: {
    text?: string;
    color?: StandaloneOneColumnEyebrowColor;
  };
  /** Level sets both the outline and the look (H1 hero size, else section size). */
  heading?: {
    text?: string;
    level?: StandaloneOneColumnHeadingLevel;
    /** Unset: the level sets the look. Medium is H2 to H4 only; section and large also apply to an H1. */
    size?: StandaloneOneColumnHeadingSize;
    /** Balanced lines (default) or lines that fill the width. */
    wrap?: StandaloneTwoColumnHeadingWrap;
  };
  body?: PortableTextBlock[];
  /** Two-column sizes plus extra large (hero intro). */
  bodySize?: StandaloneOneColumnBodySize;
  /** Readable measure (default) or the full column. */
  textWidth?: StandaloneOneColumnTextWidth;
  buttons?: StandaloneOneColumnButton[];
  /** Under the text (default) or beside it from 768px (left aligned only). */
  buttonPosition?: StandaloneOneColumnButtonPosition;
  /** Optional image (logo lockup, logo wall) with required alt text. */
  image?: StandaloneTwoColumnImage;
  /** Above the text (default), below it, or beside it (boxed card only). */
  imagePosition?: StandaloneOneColumnImagePosition;
  /** Largest width the image may take (small, for logos, by default). */
  imageWidth?: StandaloneOneColumnImageWidth;
  /** Optional HubSpot form under the text and buttons. */
  form?: StandaloneOneColumnHubspotForm | null;
  /** One column (default) or two from tablet. */
  formLayout?: StandaloneOneColumnFormLayout;
  /** Rounded card filled with the background, on this light surround; none by default. */
  boxed?: StandaloneOneColumnBoxed;
  /** Boxed card only: decorative image covering the area around the card (no alt text). */
  surroundImage?: StandaloneTwoColumnImage;
  documentId?: string;
  documentType?: string;
}
