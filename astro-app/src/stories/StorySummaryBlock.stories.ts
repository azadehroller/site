import type { Meta, StoryObj } from 'astrobook';
import StorySummaryBlock from '@components/StorySummaryBlock.astro';
import { summary } from './customerStory/fixtures';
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

/** Live /customers/stories/area-51: two paragraphs, a logo, facts without labels, and the map. */
export const CustomerStory: Story = {
  args: { ...summary, mapBackground: true } as Story['args'],
};
