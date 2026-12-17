import type { Meta, StoryObj } from 'astrobook';
import StatsRowBlock from '@components/StatsRowBlock.astro';
import { getStartedStatsRowProps } from './statsRow/fixtures';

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
