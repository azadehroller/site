export * from './options';

import type { LegalNoticePadding } from './options';

/** One regional paragraph: a bold label (e.g. "United States") and its text. */
export interface LegalNoticeRegion {
  _key?: string;
  label?: string;
  text?: string;
}

export interface LegalNoticeProps {
  _type?: 'legalNoticeBlock';
  _key?: string;
  eyebrow?: string;
  /** Always an H2. */
  heading?: string;
  /** Line under the heading, above the rule. */
  intro?: string;
  regions?: LegalNoticeRegion[] | null;
  /** Optional paragraph after the regions. */
  closingText?: string;
  paddingTop?: LegalNoticePadding;
  paddingBottom?: LegalNoticePadding;
  documentId?: string;
  documentType?: string;
}
