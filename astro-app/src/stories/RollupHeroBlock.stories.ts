import type { Meta, StoryObj } from 'astrobook';
import RollupHeroBlock from '@components/RollupHeroBlock.astro';
import { rollupHeroProps, rollupHeroStripProps } from './landing/fixtures';

const meta: Meta<typeof RollupHeroBlock> = {
  title: 'Roll-up Hero',
  component: RollupHeroBlock,
};

export default meta;
type Story = StoryObj<typeof RollupHeroBlock>;

/** Live /2023-rollup. */
export const Default: Story = {
  args: rollupHeroProps,
};

/** Live /2024-rollup. */
export const Strip: Story = {
  args: rollupHeroStripProps,
};
