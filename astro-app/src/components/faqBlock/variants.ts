export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type { FaqBlockBackground, FaqBlockPadding, FaqBlockTheme } from './options';

/** One question and its answer. */
export interface FaqBlockItem {
  _key?: string;
  /** Plain text, shown in the summary. */
  question?: string;
  /** Minimal Portable Text: paragraphs, bold, italic, links, bullet lists. */
  answer?: PortableTextBlock[] | null;
}

export interface FaqBlockProps {
  _type?: 'faqBlock';
  _key?: string;
  theme?: FaqBlockTheme;
  background?: FaqBlockBackground;
  paddingTop?: FaqBlockPadding;
  paddingBottom?: FaqBlockPadding;
  /** Optional line above the heading. Never a heading. */
  eyebrow?: string;
  /** Always rendered as an H2 (the page H1 belongs to the hero). */
  heading?: string;
  items?: FaqBlockItem[] | null;
  /** Open the first answer on load. Live opens none. */
  openFirst?: boolean;
  documentId?: string;
  documentType?: string;
}
