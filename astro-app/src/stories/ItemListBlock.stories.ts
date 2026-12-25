import type { Meta, StoryObj } from 'astrobook';
import ItemListBlock from '@components/ItemListBlock.astro';
import { iconsProps, tiersProps, mediaProps, splitProps, columnsProps } from './itemList/fixtures';

const meta: Meta<typeof ItemListBlock> = {
  title: 'Item List',
  component: ItemListBlock,
};

export default meta;
type Story = StoryObj<typeof ItemListBlock>;

/** Live /partners/integration, "How we grow together" (icons left out here). */
export const Icons: Story = {
  args: iconsProps,
};

/** Live /partners/integration, "Perks at every level". */
export const Tiers: Story = {
  args: tiersProps,
};

/** Live /partners/integration, "API documentation" (icons left out here). */
export const Media: Story = {
  args: mediaProps,
};

/** Live /partner-program, "Explore the ROLLER partnerships community". */
export const Split: Story = {
  args: splitProps,
};

/** Live /professional-services/implementation, "Why ROLLER Professional Services?" (icons left out here). */
export const Columns: Story = {
  args: columnsProps,
};
