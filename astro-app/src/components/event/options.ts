/**
 * Options and limits of the event page blocks (Event Agenda, Event Partner
 * Cards, Event Sign-up). Read by the Astro components and the Sanity schemas.
 */
export const EVENT_AGENDA_DESIGNS = [
  { title: 'Accordion on dark blue (2026 pages)', value: 'accordion' },
  { title: 'Sliding day cards on light blue', value: 'cards' },
] as const;

export const EVENT_LIMITS = {
  daysMax: 10,
  itemsMax: 15,
  partnersMin: 3,
  partnersMax: 12,
} as const;

export const EVENT_AGENDA_LABELS = {
  previous: 'Previous days',
  next: 'Next days',
} as const;

export type EventAgendaDesign = (typeof EVENT_AGENDA_DESIGNS)[number]['value'];

export const resolveEventAgendaDesign = (value: string | null | undefined): EventAgendaDesign =>
  value === 'cards' ? 'cards' : 'accordion';

/** `{ title, value }` lists for Sanity `options.list`. */
export { toSanityList } from '../standaloneTwoColumn/options';
