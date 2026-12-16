export * from './options';

import type { CtaBandButtonColour, CtaBandTheme } from './options';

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
  /** Navy by default (white on the dark themes), or red. */
  buttonColour?: CtaBandButtonColour;
  documentId?: string;
  documentType?: string;
}
