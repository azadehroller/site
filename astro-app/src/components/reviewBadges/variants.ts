export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  ReviewBadgesAlignment,
  ReviewBadgesBackground,
  ReviewBadgesEyebrowColor,
  ReviewBadgesHeadingLevel,
  ReviewBadgesLayout,
  ReviewBadgesPadding,
  ReviewBadgesTextColor,
  ReviewBadgesTheme,
} from './options';

export interface ReviewBadge {
  _key?: string;
  /** Describes the award, e.g. "Users love ROLLER Software on G2". Also the link's name. */
  alt?: string;
  image?: StandaloneTwoColumnImage;
  /** Review site page for this award. Without one the badge shows as a plain image. */
  href?: string;
  openInNewTab?: boolean;
}

/** The referenced global Review Badges document, projected (see queries/reviewBadges.ts). */
export interface ReviewBadgeSet {
  _id?: string;
  _type?: string;
  /** Internal name of the global document (Studio only). */
  title?: string;
  badges?: ReviewBadge[] | null;
}

export interface ReviewBadgesProps {
  _type?: 'reviewBadges';
  _key?: string;
  theme?: ReviewBadgesTheme;
  background?: ReviewBadgesBackground;
  textColor?: ReviewBadgesTextColor;
  paddingTop?: ReviewBadgesPadding;
  paddingBottom?: ReviewBadgesPadding;
  alignment?: ReviewBadgesAlignment;
  layout?: ReviewBadgesLayout;
  eyebrow?: {
    text?: string;
    color?: ReviewBadgesEyebrowColor;
  };
  heading?: {
    text?: string;
    level?: ReviewBadgesHeadingLevel;
  };
  text?: string;
  badgeSet?: ReviewBadgeSet | null;
  documentId?: string;
  documentType?: string;
}
