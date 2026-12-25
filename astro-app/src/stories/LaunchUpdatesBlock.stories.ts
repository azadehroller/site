import type { Meta, StoryObj } from 'astrobook';
import LaunchUpdatesBlock from '@components/LaunchUpdatesBlock.astro';
import { updatesProps } from './launch/fixtures';

const meta: Meta<typeof LaunchUpdatesBlock> = {
  title: 'Launch Updates',
  component: LaunchUpdatesBlock,
};

export default meta;
type Story = StoryObj<typeof LaunchUpdatesBlock>;

/** Live November 2026 and May 2026. */
export const Accordion: Story = { args: updatesProps };

/** Live November 2025. */
export const Columns: Story = { args: { ...updatesProps, _key: 'columns', layout: 'columns' } };
