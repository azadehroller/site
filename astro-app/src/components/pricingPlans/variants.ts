export * from './options';

import type { BlockLink } from '../foundation/blockLink';
import type { PricingPlansColumn, PricingPlansPadding } from './options';

export interface PricingPlan {
  _key?: string;
  name?: string;
  description?: string;
  /** Line above the list, e.g. "Includes everything in Lite plus:". */
  itemsLabel?: string;
  items?: string[] | null;
  button?: BlockLink | null;
  /** e.g. "Most Popular". Raises the card and makes its button red. */
  badge?: string;
}

/** One value per plan: "yes" is a tick, empty is an empty cell, other text is shown as typed. */
export type PricingPlansRowValues = Partial<Record<PricingPlansColumn, string | null>>;

export interface PricingPlansRow {
  _key?: string;
  name?: string;
  href?: string;
  /** Explains the feature, behind the question mark. */
  help?: string;
  values?: PricingPlansRowValues | null;
  /** Explains the value, for the plans in `valueHelpColumns`. */
  valueHelp?: string;
  valueHelpColumns?: string[] | null;
}

export interface PricingPlansGroup {
  _key?: string;
  /** Empty: the rows follow the plan names directly. */
  title?: string;
  rows?: PricingPlansRow[] | null;
}

export interface PricingPlansProps {
  _type?: 'pricingPlansBlock';
  _key?: string;
  plans?: PricingPlan[] | null;
  groups?: PricingPlansGroup[] | null;
  paddingTop?: PricingPlansPadding;
  paddingBottom?: PricingPlansPadding;
  documentId?: string;
  documentType?: string;
}
