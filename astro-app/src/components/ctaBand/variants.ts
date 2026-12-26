export * from './options';

import type { ConsensusDemoFields, LinkOrConsensusAction } from '../consensus/options';
import type { BlockLink } from '../foundation/blockLink';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { CtaBandButtonColour, CtaBandCopyWidth, CtaBandHeadingSize, CtaBandHeadingWrap, CtaBandImageSide, CtaBandTheme } from './options';

export interface CtaBandButton extends ConsensusDemoFields {
  label?: string;
  /** Unset means a link. `consensus` opens the demo in a dialog. */
  action?: LinkOrConsensusAction;
  /** Full URL, site path (/pricing) or in-page anchor (#book-a-demo). */
  href?: string;
  openInNewTab?: boolean;
}

export interface CtaBandProps {
  _type?: 'ctaBandBlock';
  _key?: string;
  /** Sets background, text colour and button together. */
  theme?: CtaBandTheme;
  /** Optional small capitals above the heading. */
  eyebrow?: string;
  /** Always rendered as an H2. */
  heading?: string;
  /** Optional plain paragraph under the heading. */
  text?: string;
  button?: CtaBandButton;
  /** Optional outlined button beside the first (live /partners/qubicaamf). */
  secondButton?: (BlockLink & CtaBandButton) | null;
  /** Navy by default (white on the dark themes), or red. */
  buttonColour?: CtaBandButtonColour;
  /** 48px (default) or 40px heading. */
  headingSize?: CtaBandHeadingSize;
  /** Balanced lines (default) or lines that fill the width. */
  headingWrap?: CtaBandHeadingWrap;
  /** 9 (default) or 10 of 12 columns from 768px. */
  copyWidth?: CtaBandCopyWidth;
  /** 48px more under the text from 768px (live industry sub-pages). */
  extraSpaceBelow?: boolean;
  /**
   * Optional picture filling half of the band, edge to edge (live guide pages,
   * e.g. /blog/industries/trampoline-parks). The buttons move under the text.
   */
  image?: StandaloneTwoColumnImage | null;
  /** Replaces the picture below 768px. */
  phoneImage?: StandaloneTwoColumnImage | null;
  /** Right (default) or left, from 1024px. */
  imageSide?: CtaBandImageSide;
  /**
   * Set in code by the product launch pages (LaunchPage.astro), not a Studio
   * option: live's smaller heading and tighter spacing on those pages.
   */
  design?: 'launch';
  documentId?: string;
  documentType?: string;
}
