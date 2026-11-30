import type { Meta, StoryObj } from 'astrobook';
import GlobalStatsBlock from '@components/GlobalStatsBlock.astro';
import { englishGlobalStats, frenchGlobalStats, germanGlobalStats } from './globalStats/fixtures';

const meta: Meta<typeof GlobalStatsBlock> = {
  title: 'Global Stats',
  component: GlobalStatsBlock,
};

export default meta;
type Story = StoryObj<typeof GlobalStatsBlock>;

export const English: Story = {
  args: {
    language: 'en',
    content: englishGlobalStats,
  },
};

export const German: Story = {
  args: {
    language: 'de',
    content: germanGlobalStats,
  },
};

export const French: Story = {
  args: {
    language: 'fr',
    content: frenchGlobalStats,
  },
};
