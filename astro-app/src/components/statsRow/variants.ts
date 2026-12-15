export * from './options';

import type { StatsRowBackground, StatsRowPadding, StatsRowTheme } from './options';

/** One stat. Both values are plain text, shown as typed. */
export interface StatsRowItem {
  _key?: string;
  /** The figure, typed as text, e.g. "1.5x larger", "50%", "-40%". */
  number?: string;
  /** What the figure measures, e.g. "Basket size". */
  label?: string;
}

export interface StatsRowProps {
  _type?: 'statsRowBlock';
  _key?: string;
  theme?: StatsRowTheme;
  background?: StatsRowBackground;
  paddingTop?: StatsRowPadding;
  paddingBottom?: StatsRowPadding;
  /** Live has no top padding on this row below 768px. Unset counts as true. */
  noSpaceAboveOnPhones?: boolean;
  items?: StatsRowItem[] | null;
  documentId?: string;
  documentType?: string;
}
