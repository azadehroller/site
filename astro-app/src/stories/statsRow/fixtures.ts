import type { StatsRowProps } from '@components/statsRow/variants';

/*
 * Live roller.software/get-started stats row (December 2026). Numbers and
 * labels are verbatim from the live page, in live order. Live's "-40% " has a
 * trailing space; it is trimmed here (it does not render).
 */
export const getStartedStatsRowProps: StatsRowProps = {
  _key: 'getStartedStatsRow',
  theme: 'light',
  background: 'softBlue',
  paddingTop: 'default',
  paddingBottom: 'default',
  noSpaceAboveOnPhones: true,
  items: [
    { _key: 'basket', number: '1.5x larger', label: 'Basket size' },
    { _key: 'admin', number: '50%', label: 'Reduction in admin time' },
    { _key: 'guest', number: '27% higher', label: 'Guest experience' },
    { _key: 'labour', number: '-40%', label: 'Admin labour costs' },
  ],
};
