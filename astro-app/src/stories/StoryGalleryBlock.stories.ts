import type { Meta, StoryObj } from 'astrobook';
import StoryGalleryBlock from '@components/StoryGalleryBlock.astro';
import { gallery } from './customerStory/fixtures';

/** Customer Story documents only. */
const meta: Meta<typeof StoryGalleryBlock> = {
  title: 'Story Gallery',
  component: StoryGalleryBlock,
};

export default meta;
type Story = StoryObj<typeof StoryGalleryBlock>;

/** Live /customers/stories/area-51: a slow row that repeats, and stands still with reduced motion. */
export const Default: Story = { args: gallery };
