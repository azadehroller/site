export * from './options';

import type { ComparisonListBackground, ComparisonListPadding } from './options';

/** One column: a heading bar and its items (plain strings). */
export interface ComparisonListColumn {
  /** Shown as an H3 in the coloured bar. */
  heading?: string;
  items?: string[] | null;
}

export interface ComparisonListProps {
  _type?: 'comparisonListBlock';
  _key?: string;
  eyebrow?: string;
  /** Always an H2. */
  heading?: string;
  text?: string;
  /** Blue bar, a check per item. */
  rollerColumn?: ComparisonListColumn | null;
  /** Dark navy bar, a cross per item. */
  othersColumn?: ComparisonListColumn | null;
  background?: ComparisonListBackground;
  paddingTop?: ComparisonListPadding;
  paddingBottom?: ComparisonListPadding;
  documentId?: string;
  documentType?: string;
}
