import type { Meta, StoryObj } from 'astrobook';
import PhotoStripBlock from '@components/PhotoStripBlock.astro';
import { photoStripProps } from './company/fixtures';

const meta: Meta<typeof PhotoStripBlock> = {
  title: 'Photo Strip',
  component: PhotoStripBlock,
};

export default meta;
type Story = StoryObj<typeof PhotoStripBlock>;

/** Live /people-and-culture/careers-jobs. */
export const Default: Story = {
  args: photoStripProps,
};

/** Live 2026 event pages. */
export const DarkBlue: Story = {
  args: { ...photoStripProps, background: 'darkBlue', paddingTop: 'small', paddingBottom: 'none' },
};
