/**
 * Single source of truth for Plan Summary options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * Live roller.software/solutions/grow-your-business "Subscription plans":
 * centred eyebrow, H2 and text, three white cards (plan name, one sentence, a
 * rule, "Includes:" and a short list), one red button. Live shows no prices
 * here, so there is no price field.
 *
 * Backgrounds are light only: the cards are white with navy text.
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

/** Section backgrounds. Live: soft blue. */
export const PLAN_SUMMARY_BACKGROUNDS = [
  { title: 'Soft blue (#EBF2FE)', value: 'softBlue' },
  { title: 'Light blue (#F5F8FF)', value: 'lightBlue' },
  { title: 'White', value: 'white' },
] as const;

export const PLAN_SUMMARY_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/** Editor limits, shared by schema validation and the component. */
export const PLAN_SUMMARY_LIMITS = {
  eyebrowMax: 60,
  headingMax: 90,
  /** Soft limit: live's is 125 characters. */
  textRecommendedMax: 240,
  plansMin: 2,
  plansMax: 3,
  planNameMax: 30,
  /** Soft limit: live's longest is 74 characters. */
  planDescriptionRecommendedMax: 120,
  itemsLabelMax: 60,
  itemsMin: 3,
  itemsMax: 8,
  itemMax: 80,
  buttonLabelMax: 30,
} as const;

export const PLAN_SUMMARY_DEFAULTS = {
  background: 'softBlue',
  paddingTop: 'default',
  paddingBottom: 'default',
} as const;

export type PlanSummaryBackground = OptionValue<typeof PLAN_SUMMARY_BACKGROUNDS>;
export type PlanSummaryPadding = StandaloneTwoColumnPadding;

/** Unset or unknown: soft blue. */
export function resolvePlanSummaryBackground(raw: string | null | undefined): PlanSummaryBackground {
  return PLAN_SUMMARY_BACKGROUNDS.some((option) => option.value === raw)
    ? (raw as PlanSummaryBackground)
    : PLAN_SUMMARY_DEFAULTS.background;
}

export const resolvePlanSummaryPadding = resolveStandaloneTwoColumnPadding;
