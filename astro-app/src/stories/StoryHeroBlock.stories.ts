import type { Meta, StoryObj } from 'astrobook';
import StoryHeroBlock from '@components/StoryHeroBlock.astro';
import { hero } from './customerStory/fixtures';

/** Customer Story documents only. */
const meta: Meta<typeof StoryHeroBlock> = {
  title: 'Story Hero',
  component: StoryHeroBlock,
};

export default meta;
type Story = StoryObj<typeof StoryHeroBlock>;

/** Live /customers/stories/area-51: the button opens the video in a popup that ends on "Get started". */
export const Default: Story = { args: hero };

/** Without a Wistia ID the button is left out. */
export const NoVideo: Story = { args: { ...hero, videoId: undefined } };
