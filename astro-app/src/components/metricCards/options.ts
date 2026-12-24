/**
 * Single source of truth for Metric Cards options.
 *
 * Live /partners/qubicaamf "See how real operators are using Conqueror ROLLER
 * today": photo cards with a customer logo, a headline figure, one bold line,
 * one line of text and a "Learn more" button.
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const METRIC_CARDS_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

export const METRIC_CARDS_LIMITS = {
  headingMax: 90,
  textRecommendedMax: 240,
  cardsMin: 2,
  cardsMax: 3,
  figureMax: 12,
  resultMax: 80,
  detailMax: 80,
} as const;

export const METRIC_CARDS_DEFAULTS = {
  paddingTop: 'default',
  paddingBottom: 'default',
} as const;

export type MetricCardsPadding = StandaloneTwoColumnPadding;

export const resolveMetricCardsPadding = resolveStandaloneTwoColumnPadding;
