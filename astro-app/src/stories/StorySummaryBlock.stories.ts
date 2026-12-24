import type { Meta, StoryObj } from 'astrobook';
import StorySummaryBlock from '@components/StorySummaryBlock.astro';
import { storySummaryProps } from './storySummary/fixtures';

const meta: Meta<typeof StorySummaryBlock> = {
  title: 'Story Summary',
  component: StorySummaryBlock,
};

export default meta;
type Story = StoryObj<typeof StorySummaryBlock>;

/** Live /partners/qubicaamf, under the video hero. */
export const Default: Story = {
  args: storySummaryProps,
};
