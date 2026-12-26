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

/** Live roller.software/solutions/enterprise, the row under the hero (read 2026-12-24). */
export const enterpriseStatsRowProps: StatsRowProps = {
  _key: 'enterpriseStatsRow',
  theme: 'dark',
  background: 'blueToRed',
  items: [
    { _key: 'uptime', number: '99.99%', label: 'platform uptime.' },
    { _key: 'setup', number: '35%', label: 'decrease in additional location set-up time with HQ.' },
    { _key: 'basket', number: '50%', label: 'increase in basket size.' },
    { _key: 'booking', number: '70%', label: 'reduction in booking management time.' },
  ],
};

/** Live roller.software/solutions/grow-your-business, the row under the hero. */
export const growStatsRowProps: StatsRowProps = {
  _key: 'growStatsRow',
  theme: 'light',
  background: 'paleBlue',
  items: [
    { _key: 'party', number: '30%', label: 'reduction in party booking admin.' },
    { _key: 'revenue', number: '30%', label: 'increase in average online revenue.' },
    { _key: 'booking', number: '70%', label: 'reduction in booking management time.' },
  ],
};

/** The same section on all three live solution pages: big figures over the globe. */
export const globeStatsRowProps: StatsRowProps = {
  _key: 'globeStatsRow',
  layout: 'stackedRight',
  theme: 'dark',
  background: 'darkBlue',
  backgroundImage: {
    asset: {
      url: 'https://www.roller.software/hubfs/globe-bg.png',
      metadata: { dimensions: { width: 1920, height: 728 } },
    },
  },
  items: [
    { _key: 'transactions', number: '$5B transactions', label: 'processed in the last 12 months' },
    { _key: 'guests', number: '165 million guests', label: 'served annually through the platform' },
    { _key: 'bookings', number: '8 million bookings', label: 'created each and every month' },
    { _key: 'countries', number: '30+ countries', label: 'trusted by venues around the globe' },
  ],
};

/** Live roller.software/fr/commencer: small heading, compact figures. */
export const compactStatsRowProps: StatsRowProps = {
  _key: 'frCommencerStats',
  heading: 'Pourquoi les meilleures attractions choisissent ROLLER',
  figureSize: 'compact',
  theme: 'light',
  background: 'softBlueFade',
  noSpaceAboveOnPhones: false,
  items: [
    { _key: 'basket', number: '1,5x', label: 'Taille du panier' },
    { _key: 'admin', number: '50 %', label: 'Réduction du temps administratif' },
    { _key: 'guest', number: '+27 %', label: 'Expérience visiteur' },
    { _key: 'labour', number: '-40 %', label: "Coûts de main-d'œuvre administrative" },
  ],
};
