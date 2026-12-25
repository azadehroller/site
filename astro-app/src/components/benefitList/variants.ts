export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  BenefitListBackground,
  BenefitListDesign,
  BenefitListHeadingLevel,
  BenefitListImageHeight,
  BenefitListImageSide,
  BenefitListPadding,
} from './options';

export interface BenefitListItem {
  _key?: string;
  /** Decorative SVG (the title names the benefit): always rendered with empty alt. */
  icon?: StandaloneTwoColumnImage | null;
  /** One level below the block heading (H3 under an H2). */
  title?: string;
  text?: string;
  /** e.g. "See for yourself". Shown only with a link. */
  linkLabel?: string;
  /** Full URL or site path. */
  linkHref?: string;
}

export interface BenefitListProps {
  _type?: 'benefitListBlock';
  _key?: string;
  eyebrow?: string;
  heading?: string;
  headingLevel?: BenefitListHeadingLevel;
  /** Optional short paragraph under the heading. */
  intro?: string;
  items?: BenefitListItem[] | null;
  /** Optional image beside the benefits from 768px (without it: up to 4 benefits in a row); alt text required (hidden on phones, as live). */
  image?: StandaloneTwoColumnImage | null;
  imageSide?: BenefitListImageSide;
  /** Follows the text (default) or at least 536px from 768px. */
  imageHeight?: BenefitListImageHeight;
  background?: BenefitListBackground;
  /** Unset is the usual list. */
  design?: BenefitListDesign;
  /** Centred design only: blue button under the benefits. */
  button?: { label?: string; href?: string } | null;
  /** Centred design only: picture along the bottom edge of the section. */
  bandImage?: StandaloneTwoColumnImage | null;
  paddingTop?: BenefitListPadding;
  paddingBottom?: BenefitListPadding;
  documentId?: string;
  documentType?: string;
}
