import type { Meta, StoryObj } from 'astrobook';
import StoryStatsBlock from '@components/StoryStatsBlock.astro';
import { storyStatsProps } from './landing/fixtures';

const meta: Meta<typeof StoryStatsBlock> = {
  title: 'Story Stats',
  component: StoryStatsBlock,
};

export default meta;
type Story = StoryObj<typeof StoryStatsBlock>;

/** Live /2025-roll-up-year-in-review. */
export const Default: Story = {
  args: storyStatsProps,
};
