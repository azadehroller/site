import type { Meta, StoryObj } from 'astrobook';
import MonthlyFeaturesBlock from '@components/MonthlyFeaturesBlock.astro';
import { monthlyFeaturesProps, monthlyFeaturesLightProps } from './landing/fixtures';

const meta: Meta<typeof MonthlyFeaturesBlock> = {
  title: 'Monthly Features',
  component: MonthlyFeaturesBlock,
};

export default meta;
type Story = StoryObj<typeof MonthlyFeaturesBlock>;

/** Live /2023-rollup. */
export const Default: Story = {
  args: monthlyFeaturesProps,
};

/** Live /2025-roll-up-year-in-review. */
export const Light: Story = {
  args: monthlyFeaturesLightProps,
};
