import type { Meta, StoryObj } from 'astrobook';
import OpenPositionsBlock from '@components/OpenPositionsBlock.astro';
import { openPositionsProps } from './company/fixtures';

const meta: Meta<typeof OpenPositionsBlock> = {
  title: 'Open Positions',
  component: OpenPositionsBlock,
};

export default meta;
type Story = StoryObj<typeof OpenPositionsBlock>;

/** Live /people-and-culture/careers-jobs. */
export const Default: Story = {
  args: openPositionsProps,
};

/** A board that does not exist: the block says the jobs can't be shown. */
export const JobsUnavailable: Story = {
  args: { ...openPositionsProps, boardToken: 'rollerdoesnotexist' },
};
