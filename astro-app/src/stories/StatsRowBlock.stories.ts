import type { Meta, StoryObj } from 'astrobook';
import StatsRowBlock from '@components/StatsRowBlock.astro';
import {
  enterpriseStatsRowProps,
  getStartedStatsRowProps,
  globeStatsRowProps,
  growStatsRowProps,
  compactStatsRowProps,
} from './statsRow/fixtures';

const meta: Meta<typeof StatsRowBlock> = {
  title: 'Stats Row Block',
  component: StatsRowBlock,
};

export default meta;
type Story = StoryObj<typeof StatsRowBlock>;

/** Live Get Started row: four stats on soft blue, no space above on phones. */
export const GetStartedStats: Story = {
  args: getStartedStatsRowProps,
};

/** Dark theme on navy: white text, same rules between stats. */
export const DarkNavy: Story = {
  args: {
    ...getStartedStatsRowProps,
    _key: 'darkNavy',
    theme: 'dark',
    background: 'navy',
  },
};

/** Minimum: two stats, normal space above on phones too. */
export const TwoStats: Story = {
  args: {
    ...getStartedStatsRowProps,
    _key: 'twoStats',
    noSpaceAboveOnPhones: false,
    items: getStartedStatsRowProps.items?.slice(0, 2),
  },
};

/** Maximum: four stats, German-length labels wrap inside each stat. */
export const FourStatsLongCopy: Story = {
  args: {
    ...getStartedStatsRowProps,
    _key: 'fourStatsLongCopy',
    items: [
      { _key: 'a', number: '1,5x größer', label: 'Durchschnittlicher Warenkorbwert pro Besuch' },
      { _key: 'b', number: '50%', label: 'Weniger Verwaltungsaufwand' },
      { _key: 'c', number: '27% höher', label: 'Gästezufriedenheit' },
      { _key: 'd', number: '-40%', label: 'Personalkosten in der Verwaltung' },
    ],
  },
};

/**
 * Live /solutions/enterprise: blue to red, white text and rules. The band
 * stops at 87% red so the 20px labels stay at least 4.5:1.
 */
export const BlueToRed: Story = {
  args: enterpriseStatsRowProps,
};

/** Live /solutions/multi-venue: bright blue (#0960F6), white text and rules. */
export const BrightBlue: Story = {
  args: { ...enterpriseStatsRowProps, _key: 'brightBlue', background: 'brightBlue' },
};

/** Live /solutions/grow-your-business: three stats on pale blue (#CEDFFD). */
export const PaleBlue: Story = {
  args: growStatsRowProps,
};

/**
 * Live solution pages, "$5B transactions": blue figures and white labels in
 * the right half from 768px, full width on phones, over the globe.
 */
export const StackedOverGlobe: Story = {
  args: globeStatsRowProps,
};

/** Stacked without an image, light theme: navy labels. */
export const StackedLight: Story = {
  args: {
    ...globeStatsRowProps,
    _key: 'stackedLight',
    theme: 'light',
    background: 'softBlue',
    backgroundImage: undefined,
  },
};

/** Stacked on bright blue: the figures turn white, blue would not show. */
export const StackedBrightBlue: Story = {
  args: { ...globeStatsRowProps, _key: 'stackedBlue', background: 'brightBlue', backgroundImage: undefined },
};

/** Live /fr/commencer: small blue heading, 48px figures without rules. */
export const CompactWithHeading: Story = {
  args: compactStatsRowProps,
};
