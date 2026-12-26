export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  StatsRowBackground,
  StatsRowFigureSize,
  StatsRowLayout,
  StatsRowPadding,
  StatsRowTheme,
} from './options';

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
  /** Small blue capitals above the figures, an H2. */
  heading?: string;
  /** Unset counts as 'large'. Side by side layout only. */
  figureSize?: StatsRowFigureSize;
  /** Unset counts as 'row'. */
  layout?: StatsRowLayout;
  theme?: StatsRowTheme;
  background?: StatsRowBackground;
  /** Decorative. Stacked layout on a dark theme only. */
  backgroundImage?: StandaloneTwoColumnImage | null;
  paddingTop?: StatsRowPadding;
  paddingBottom?: StatsRowPadding;
  /** Live has no top padding on this row below 768px. Unset counts as true. Side by side layout only. */
  noSpaceAboveOnPhones?: boolean;
  items?: StatsRowItem[] | null;
  documentId?: string;
  documentType?: string;
}
