import type { Meta, StoryObj } from 'astrobook';
import GlobalStatsVariantGrid from '@components/globalStats/GlobalStatsVariantGrid.astro';
import { englishGlobalStats, frenchGlobalStats, germanGlobalStats } from './globalStats/fixtures';

const meta: Meta<typeof GlobalStatsVariantGrid> = {
  title: 'Global Stats/Variations',
  component: GlobalStatsVariantGrid,
};

export default meta;
type Story = StoryObj<typeof GlobalStatsVariantGrid>;

export const Languages: Story = {
  args: {
    items: [
      { label: 'English', content: englishGlobalStats },
      { label: 'German', content: germanGlobalStats },
      { label: 'French', content: frenchGlobalStats },
    ],
  },
};
