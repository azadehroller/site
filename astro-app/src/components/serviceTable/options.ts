/**
 * Single source of truth for Service Tables options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * The live roller.software price cards of /professional-services/implementation
 * (two tables) and /professional-services/training-and-technical (one): a navy
 * title bar, then one row per service with its price or a link on the right.
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const SERVICE_TABLE_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

export const SERVICE_TABLE_LIMITS = {
  tablesMin: 1,
  tablesMax: 6,
  titleMax: 80,
  rowsMin: 1,
  rowsMax: 15,
  nameMax: 80,
  priceMax: 60,
  noteMax: 300,
} as const;

export type ServiceTablePadding = StandaloneTwoColumnPadding;

export const resolveServiceTablePadding = resolveStandaloneTwoColumnPadding;
