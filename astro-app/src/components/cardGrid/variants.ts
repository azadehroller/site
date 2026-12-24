export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  CardGridBackground,
  CardGridCardStyle,
  CardGridColumns,
  CardGridHeadingAlign,
  CardGridHeadingSize,
  CardGridLinkStyle,
  CardGridPadding,
  CardGridTitlePlacement,
} from './options';

export interface CardGridLink {
  /** Visible label, e.g. "Get started" or "Learn more". */
  label?: string;
  /** Full URL, site path (/get-started) or in-page anchor (#pricing). */
  href?: string;
  openInNewTab?: boolean;
}

export interface CardGridCard {
  _key?: string;
  /** Icon, logo or (image style) picture. Empty alt = decorative (the title already names it). */
  image?: StandaloneTwoColumnImage | null;
  /** Optional small line above the title. */
  label?: string;
  /** Always an H3. */
  title?: string;
  text?: string;
  /** Story style only: who said the quote. Turns the title into a quotation. */
  quoterName?: string;
  /** Story style only: role and company, under the name. */
  quoterPosition?: string;
  /** Shown only with both a label and a link. */
  link?: CardGridLink | null;
}

export interface CardGridProps {
  _type?: 'cardGridBlock';
  _key?: string;
  eyebrow?: string;
  /** Always an H2. */
  heading?: string;
  /** Paragraphs with bold, italic and links. */
  text?: PortableTextBlock[] | null;
  cards?: CardGridCard[] | null;
  cardStyle?: CardGridCardStyle;
  columns?: CardGridColumns;
  headingAlign?: CardGridHeadingAlign;
  headingSize?: CardGridHeadingSize;
  /** Plain style only. */
  titlePlacement?: CardGridTitlePlacement;
  linkStyle?: CardGridLinkStyle;
  background?: CardGridBackground;
  paddingTop?: CardGridPadding;
  paddingBottom?: CardGridPadding;
  documentId?: string;
  documentType?: string;
}
