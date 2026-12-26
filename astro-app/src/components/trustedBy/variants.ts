export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  TrustedByBackground,
  TrustedByPadding,
  TrustedByQuoteStyle,
  TrustedByTheme,
} from './options';

/** The shared `quote` object (studio/src/schemaTypes/objects/quote.ts). */
export interface TrustedByQuote {
  quoteText?: string;
  quoterName?: string;
  quoterPosition?: string;
  /** Company logo, shown at 148 x 80. Alt is required in Studio when a logo is set. */
  quoterLogo?: StandaloneTwoColumnImage | null;
}

export interface TrustedByProps {
  _type?: 'trustedByBlock';
  _key?: string;
  theme?: TrustedByTheme;
  background?: TrustedByBackground;
  paddingTop?: TrustedByPadding;
  paddingBottom?: TrustedByPadding;
  /** Always rendered as an H2 (the page H1 belongs to the hero). */
  heading?: string;
  quote?: TrustedByQuote | null;
  /** Unset counts as 'bold'. */
  quoteStyle?: TrustedByQuoteStyle;
  /** Round photo of the person quoted, instead of the logo. Light quote style only. */
  avatar?: StandaloneTwoColumnImage | null;
  /** Wide static image under the heading and quote (customer logo wall). Not a link. */
  image?: StandaloneTwoColumnImage | null;
  /** Live hides the logo wall below 768px. Unset counts as true. */
  hideImageOnPhones?: boolean;
  /** Logos in white boxes, two per row, on phones only. */
  phoneLogos?: (StandaloneTwoColumnImage & { _key?: string })[] | null;
  documentId?: string;
  documentType?: string;
}
