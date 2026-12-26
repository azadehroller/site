import type { Meta, StoryObj } from 'astrobook';
import BlogBody from '@components/blog/BlogBody.astro';
import * as blocks from './blog/fixtures';

const meta: Meta<typeof BlogBody> = {
  title: 'Blog Post Body',
  component: BlogBody,
};

export default meta;
type Story = StoryObj<typeof BlogBody>;

/** Every block an editor can add to a post, in one article. */
export const EveryBlock: Story = { args: { body: blocks.everyBlock } };
export const KeyTakeaways: Story = { args: { body: [blocks.takeawaysBlock] } };
export const Quote: Story = { args: { body: [blocks.quoteBlock] } };
export const Table: Story = { args: { body: [blocks.tableBlock] } };
export const Faq: Story = { args: { body: [blocks.faqBlock] } };
/** Single tags that keep the style they had in HubSpot. */
export const KeptStyles: Story = { args: { body: blocks.keptStyleBlocks } };
