import type { Meta, StoryObj } from 'astrobook';
import ContentTabsBlock from '@components/ContentTabsBlock.astro';
import { contentTabsProps } from './company/fixtures';

const meta: Meta<typeof ContentTabsBlock> = {
  title: 'Content Tabs',
  component: ContentTabsBlock,
};

export default meta;
type Story = StoryObj<typeof ContentTabsBlock>;

/** Live /people-and-culture/careers-jobs. */
export const Default: Story = {
  args: contentTabsProps,
};

/** One finished tab: no tab row. */
export const OneTab: Story = {
  args: { ...contentTabsProps, tabs: contentTabsProps.tabs?.slice(0, 1) },
};
