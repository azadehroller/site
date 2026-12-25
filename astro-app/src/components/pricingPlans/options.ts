/**
 * Single source of truth for Pricing Plans options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * The live roller.software/pricing plan cards with the "Compare plan features"
 * table. A plan has the same fields as in the Plan Summary block. No price
 * fields: live shows no prices (its currency list is hidden).
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const PRICING_PLANS_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

export const PRICING_PLANS_LIMITS = {
  plansMin: 2,
  plansMax: 4,
  nameMax: 24,
  descriptionRecommendedMax: 90,
  badgeMax: 24,
  itemsLabelMax: 60,
  itemsMin: 1,
  itemsMax: 12,
  itemMax: 60,
  groupsMax: 20,
  groupTitleMax: 60,
  rowsMax: 30,
  rowNameMax: 60,
  helpMax: 300,
  valueMax: 30,
} as const;

/** Column fields of a comparison row, in the order of the plans. */
export const PRICING_PLANS_COLUMNS = ['plan1', 'plan2', 'plan3', 'plan4'] as const;

/** Typed in a comparison cell to show a tick. */
export const PRICING_PLANS_TICK = 'yes';
/** Shown as typed; read out as "Extra cost". */
export const PRICING_PLANS_EXTRA_COST = '$';

export const PRICING_PLANS_LABELS = {
  open: 'Compare plan features',
  close: 'Hide plan features',
  backToTop: 'Back to top',
} as const;

export type PricingPlansColumn = (typeof PRICING_PLANS_COLUMNS)[number];
export type PricingPlansPadding = StandaloneTwoColumnPadding;

export const resolvePricingPlansPadding = resolveStandaloneTwoColumnPadding;
