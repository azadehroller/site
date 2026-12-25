export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type { BlockLink } from '../foundation/blockLink';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  LaunchButtonStyle,
  LaunchEyebrowColour,
  LaunchGroupIcon,
  LaunchHeroTextWidth,
  LaunchMediaType,
  LaunchPhoneTitleSize,
  LaunchReportsSpace,
  LaunchTextSize,
  LaunchUpdatesLayout,
} from './options';

interface EditableBlock {
  _key?: string;
  documentId?: string;
  documentType?: string;
}

/** A Wistia video that opens in a popup, with the picture shown before it plays. */
export interface LaunchVideo {
  wistiaId?: string;
  poster?: StandaloneTwoColumnImage | null;
}

export interface LaunchHeroProps extends EditableBlock {
  _type?: 'launchHeroBlock';
  /** The H1. */
  title?: string;
  /** Two large light lines on the right, e.g. "November" and "2026". */
  sideLine1?: string;
  sideLine2?: string;
  body?: PortableTextBlock[] | null;
  textWidth?: LaunchHeroTextWidth;
  video?: LaunchVideo | null;
}

export interface LaunchButton extends BlockLink {
  _key?: string;
  style?: LaunchButtonStyle;
}

export interface LaunchHighlight {
  _key?: string;
  icon?: StandaloneTwoColumnImage | null;
  title?: string;
  text?: string;
}

export interface LaunchFeatureProps extends EditableBlock {
  _type?: 'launchFeatureBlock';
  eyebrow?: string;
  eyebrowColour?: LaunchEyebrowColour;
  title?: string;
  /** Line breaks of the title on small phones (up to 432px). */
  phoneTitle?: string;
  phoneTitleSize?: LaunchPhoneTitleSize;
  /** Small label beside the title, e.g. "Visitor growth". */
  tag?: string;
  body?: PortableTextBlock[] | null;
  textSize?: LaunchTextSize;
  buttons?: LaunchButton[] | null;
  mediaType?: LaunchMediaType;
  video?: LaunchVideo | null;
  image?: StandaloneTwoColumnImage | null;
  /** Shown below 768px instead of `image`. */
  phoneImage?: StandaloneTwoColumnImage | null;
  highlights?: LaunchHighlight[] | null;
}

export interface LaunchReleaseFeature {
  _key?: string;
  icon?: StandaloneTwoColumnImage | null;
  title?: string;
  text?: string;
}

export interface LaunchRelease {
  _key?: string;
  eyebrow?: string;
  title?: string;
  body?: PortableTextBlock[] | null;
  features?: LaunchReleaseFeature[] | null;
  link?: BlockLink | null;
  image?: StandaloneTwoColumnImage | null;
  phoneImage?: StandaloneTwoColumnImage | null;
}

export interface LaunchReleasesProps extends EditableBlock {
  _type?: 'launchReleasesBlock';
  releases?: LaunchRelease[] | null;
}

export interface LaunchUpdateGroup {
  _key?: string;
  title?: string;
  icon?: LaunchGroupIcon;
  links?: (BlockLink & { _key?: string })[] | null;
}

export interface LaunchUpdatesProps extends EditableBlock {
  _type?: 'launchUpdatesBlock';
  layout?: LaunchUpdatesLayout;
  eyebrow?: string;
  title?: string;
  body?: PortableTextBlock[] | null;
  groups?: LaunchUpdateGroup[] | null;
}

export interface LaunchReport {
  _key?: string;
  title?: string;
  link?: BlockLink | null;
}

export interface LaunchReportsProps extends EditableBlock {
  _type?: 'launchReportsBlock';
  bandImage?: StandaloneTwoColumnImage | null;
  phoneBandImage?: StandaloneTwoColumnImage | null;
  eyebrow?: string;
  title?: string;
  body?: PortableTextBlock[] | null;
  reports?: LaunchReport[] | null;
  spaceAbove?: LaunchReportsSpace;
}
