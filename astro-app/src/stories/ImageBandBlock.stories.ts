import type { Meta, StoryObj } from 'astrobook';
import ImageBandBlock from '@components/ImageBandBlock.astro';
import { storyImage } from './standaloneTwoColumn/fixtures';

const meta: Meta<typeof ImageBandBlock> = {
  title: 'Image Band',
  component: ImageBandBlock,
};

export default meta;
type Story = StoryObj<typeof ImageBandBlock>;

/** Live /2025-benchmark-report: the whole image shrinks with the screen. */
export const Shrink: Story = {
  args: { _key: 'shrink', image: storyImage, background: 'lightBlue', spaceBelow: 'default' },
};

/** Keeps its size on narrower screens; the sides are cut off. */
export const Crop: Story = {
  args: { _key: 'crop', image: storyImage, fit: 'crop' },
};

/** Live /2026-benchmark-report: a different image below 768px. */
export const PhoneImage: Story = {
  args: {
    _key: 'phoneImage',
    image: storyImage,
    phoneImage: { asset: { url: '/images/family-fun.png' }, alt: 'Phone version' },
    background: 'darkBlue',
  },
};
