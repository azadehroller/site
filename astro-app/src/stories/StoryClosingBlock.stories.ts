import type { Meta, StoryObj } from 'astrobook';
import StoryClosingBlock from '@components/StoryClosingBlock.astro';
import { closingButton, closingForm } from './customerStory/fixtures';

/** Customer Story documents only. */
const meta: Meta<typeof StoryClosingBlock> = {
  title: 'Story Closing',
  component: StoryClosingBlock,
};

export default meta;
type Story = StoryObj<typeof StoryClosingBlock>;

/** Live /customers/stories/we-rock-the-spectrum. */
export const WithButton: Story = { args: closingButton };

/** Live /customers/stories/area-51. */
export const WithForm: Story = { args: closingForm };
