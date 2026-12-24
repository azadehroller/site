export * from './options';

import type { PlanSummaryBackground, PlanSummaryPadding } from './options';

export interface PlanSummaryPlan {
  _key?: string;
  /** H3, shown in capitals, e.g. "Lite". */
  name?: string;
  description?: string;
  /** Line above the list, e.g. "Includes:". */
  itemsLabel?: string;
  items?: string[] | null;
}

export interface PlanSummaryButton {
  label?: string;
  /** Full URL, site path or #anchor. */
  href?: string;
  openInNewTab?: boolean;
}

export interface PlanSummaryProps {
  _type?: 'planSummaryBlock';
  _key?: string;
  eyebrow?: string;
  /** H2. */
  heading?: string;
  text?: string;
  /** 2 or 3 plans. */
  plans?: PlanSummaryPlan[] | null;
  /** One button under the plans; shown only with a label and a link. */
  button?: PlanSummaryButton | null;
  background?: PlanSummaryBackground;
  paddingTop?: PlanSummaryPadding;
  paddingBottom?: PlanSummaryPadding;
  documentId?: string;
  documentType?: string;
}
