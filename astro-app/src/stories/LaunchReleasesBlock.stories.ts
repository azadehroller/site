import type { Meta, StoryObj } from 'astrobook';
import LaunchReleasesBlock from '@components/LaunchReleasesBlock.astro';
import { releasesProps } from './launch/fixtures';

const meta: Meta<typeof LaunchReleasesBlock> = {
  title: 'Launch Releases',
  component: LaunchReleasesBlock,
};

export default meta;
type Story = StoryObj<typeof LaunchReleasesBlock>;

/** Live /product-launch. */
export const Default: Story = { args: releasesProps };
