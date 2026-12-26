export * from './options';

import type { ConsensusDemoFields, LinkOrConsensusAction } from '../consensus/options';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  CtaBannerAlignment,
  CtaBannerBackground,
  CtaBannerButtonStyle,
  CtaBannerEyebrowColor,
  CtaBannerHeadingLevel,
  CtaBannerImageLoading,
  CtaBannerPadding,
  CtaBannerTextColor,
  CtaBannerTheme,
} from './options';

export interface CtaBannerButton extends ConsensusDemoFields {
  _key?: string;
  label?: string;
  /** Unset means a link. `consensus` opens the demo in a dialog. */
  action?: LinkOrConsensusAction;
  style?: CtaBannerButtonStyle;
  link?: {
    href?: string;
    openInNewTab?: boolean;
    noFollow?: boolean;
  };
}

export interface CtaBannerProps {
  _type?: 'ctaBanner';
  _key?: string;
  theme?: CtaBannerTheme;
  background?: CtaBannerBackground;
  textColor?: CtaBannerTextColor;
  paddingTop?: CtaBannerPadding;
  paddingBottom?: CtaBannerPadding;
  alignment?: CtaBannerAlignment;
  eyebrow?: {
    text?: string;
    color?: CtaBannerEyebrowColor;
  };
  heading?: {
    text?: string;
    level?: CtaBannerHeadingLevel;
  };
  /** Plain paragraph under the heading. Line breaks are kept. */
  text?: string;
  buttons?: CtaBannerButton[];
  /** Wide image below the copy (e.g. a product dashboard). Alt is required in Studio. */
  image?: StandaloneTwoColumnImage;
  imageLoading?: CtaBannerImageLoading;
  documentId?: string;
  documentType?: string;
}
