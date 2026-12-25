import type { Meta, StoryObj } from 'astrobook';
import PricingPlansBlock from '@components/PricingPlansBlock.astro';
import { pricingPlansProps } from './pricingPlans/fixtures';

const meta: Meta<typeof PricingPlansBlock> = {
  title: 'Pricing Plans',
  component: PricingPlansBlock,
};

export default meta;
type Story = StoryObj<typeof PricingPlansBlock>;

/** Live /pricing, with a few rows of its comparison table. */
export const Default: Story = {
  args: pricingPlansProps,
};

/** Without feature groups there is no "Compare plan features" button. */
export const CardsOnly: Story = {
  args: { ...pricingPlansProps, groups: [] },
};
