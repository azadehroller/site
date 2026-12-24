import type { Meta, StoryObj } from 'astrobook';
import MetricCardsBlock from '@components/MetricCardsBlock.astro';
import { metricCardsProps } from './metricCards/fixtures';

const meta: Meta<typeof MetricCardsBlock> = {
  title: 'Metric Cards',
  component: MetricCardsBlock,
};

export default meta;
type Story = StoryObj<typeof MetricCardsBlock>;

/** Live /partners/qubicaamf. */
export const Default: Story = {
  args: metricCardsProps,
};
