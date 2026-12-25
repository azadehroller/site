import type { Meta, StoryObj } from 'astrobook';
import StorySupportBlock from '@components/StorySupportBlock.astro';
import { support } from './customerStory/fixtures';

/** Customer Story documents only. */
const meta: Meta<typeof StorySupportBlock> = {
  title: 'Story Support',
  component: StorySupportBlock,
};

export default meta;
type Story = StoryObj<typeof StorySupportBlock>;

/** Live, the same on both stories. */
export const Default: Story = { args: support };
