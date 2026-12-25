export * from './options';

import type { BlockLink } from '../foundation/blockLink';
import type { CtaBandButtonColour, CtaBandCopyWidth, CtaBandHeadingSize, CtaBandHeadingWrap, CtaBandTheme } from './options';

export interface CtaBandButton {
  label?: string;
  /** Full URL, site path (/pricing) or in-page anchor (#book-a-demo). */
  href?: string;
  openInNewTab?: boolean;
}

export interface CtaBandProps {
  _type?: 'ctaBandBlock';
  _key?: string;
  /** Sets background, text colour and button together. */
  theme?: CtaBandTheme;
  /** Always rendered as an H2. */
  heading?: string;
  /** Optional plain paragraph under the heading. */
  text?: string;
  button?: CtaBandButton;
  /** Optional outlined button beside the first (live /partners/qubicaamf). */
  secondButton?: BlockLink | null;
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
   * Set in code by the product launch pages (LaunchPage.astro), not a Studio
   * option: live's smaller heading and tighter spacing on those pages.
   */
  design?: 'launch';
  documentId?: string;
  documentType?: string;
}
