import type { Meta, StoryObj } from 'astrobook';
import ImageCardsBlock from '@components/ImageCardsBlock.astro';
import { imageCardsProps } from './landing/fixtures';

const meta: Meta<typeof ImageCardsBlock> = {
  title: 'Image Cards',
  component: ImageCardsBlock,
};

export default meta;
type Story = StoryObj<typeof ImageCardsBlock>;

/** Live /2025-roll-up-year-in-review. */
export const Default: Story = {
  args: imageCardsProps,
};
