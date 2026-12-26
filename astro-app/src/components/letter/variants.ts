import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { StandaloneTwoColumnPadding } from '../standaloneTwoColumn/options';

export interface LetterProps {
  _type?: 'letterBlock';
  _key?: string;
  /** Handwritten greeting; its alt text holds the words. */
  greetingImage?: StandaloneTwoColumnImage | null;
  /** Paragraphs, separated by an empty line. */
  text?: string;
  /** Photo and handwritten name; its alt text holds the words. */
  signatureImage?: StandaloneTwoColumnImage | null;
  paddingTop?: StandaloneTwoColumnPadding;
  paddingBottom?: StandaloneTwoColumnPadding;
  documentId?: string;
  documentType?: string;
}
