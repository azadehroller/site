import type { Meta, StoryObj } from 'astrobook';
import VideoHeroBlock from '@components/VideoHeroBlock.astro';
import { videoHeroProps } from './videoHero/fixtures';

const meta: Meta<typeof VideoHeroBlock> = {
  title: 'Video Hero',
  component: VideoHeroBlock,
};

export default meta;
type Story = StoryObj<typeof VideoHeroBlock>;

/** Live /partners/qubicaamf. */
export const Default: Story = {
  args: videoHeroProps,
};
