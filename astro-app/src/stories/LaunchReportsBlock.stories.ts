import type { Meta, StoryObj } from 'astrobook';
import LaunchReportsBlock from '@components/LaunchReportsBlock.astro';
import { reportsProps } from './launch/fixtures';

const meta: Meta<typeof LaunchReportsBlock> = {
  title: 'Launch Reports',
  component: LaunchReportsBlock,
};

export default meta;
type Story = StoryObj<typeof LaunchReportsBlock>;

export const Default: Story = { args: reportsProps };

/** Live November 2026. */
export const WithPictureBand: Story = { args: { ...reportsProps, _key: 'band', bandImage: { asset: { url: '/images/placeholder.webp' }, alt: 'Report pages' } } };

/** Live May 2026. */
export const LargeSpace: Story = { args: { ...reportsProps, _key: 'large', spaceAbove: 'large' } };
