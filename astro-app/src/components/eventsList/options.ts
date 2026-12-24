/**
 * Single source of truth for Events List options.
 *
 * Live /partners/qubicaamf "See Conqueror ROLLER in action, in person or
 * online": logo lockup, H2, text, region filter and a list of events on
 * dark blue. Live also animates a light stream behind the logo; that is not
 * built.
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

/** Regions with a filter button. Online events show under every filter, as on live. */
export const EVENTS_LIST_REGIONS = [
  { title: 'AMER', value: 'amer' },
  { title: 'EMEA', value: 'emea' },
  { title: 'APAC', value: 'apac' },
  { title: 'Online', value: 'online' },
] as const;

export const EVENTS_LIST_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

export const EVENTS_LIST_LIMITS = {
  headingMax: 90,
  textRecommendedMax: 240,
  eventsMin: 1,
  eventsMax: 20,
  titleMax: 100,
  dateMax: 40,
} as const;

export const EVENTS_LIST_DEFAULTS = {
  showFilter: true,
  paddingTop: 'default',
  paddingBottom: 'default',
} as const;

export type EventsListRegion = (typeof EVENTS_LIST_REGIONS)[number]['value'];
export type EventsListPadding = StandaloneTwoColumnPadding;

export function resolveEventsListRegion(raw: string | null | undefined): (typeof EVENTS_LIST_REGIONS)[number] | undefined {
  return EVENTS_LIST_REGIONS.find((option) => option.value === raw);
}

export const resolveEventsListPadding = resolveStandaloneTwoColumnPadding;
