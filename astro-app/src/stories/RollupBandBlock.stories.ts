import type { Meta, StoryObj } from 'astrobook';
import RollupBandBlock from '@components/RollupBandBlock.astro';
import { awardsBandProps, buttonBandProps, centredBandProps } from './landing/fixtures';

const meta: Meta<typeof RollupBandBlock> = {
  title: 'Roll-up Band',
  component: RollupBandBlock,
};

export default meta;
type Story = StoryObj<typeof RollupBandBlock>;

/** Live /2023-rollup, awards. */
export const Default: Story = {
  args: awardsBandProps,
};

/** Live /2023-rollup, "The Year of ChatGPT". */
export const WithButton: Story = {
  args: buttonBandProps,
};

/** Live /2025-roll-up-year-in-review, events. */
export const Centred: Story = {
  args: centredBandProps,
};
