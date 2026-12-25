import type { Meta, StoryObj } from 'astrobook';
import StoryArticleBlock from '@components/StoryArticleBlock.astro';
import { article } from './customerStory/fixtures';

/** Customer Story documents only. */
const meta: Meta<typeof StoryArticleBlock> = {
  title: 'Story Article',
  component: StoryArticleBlock,
};

export default meta;
type Story = StoryObj<typeof StoryArticleBlock>;

/** Live /customers/stories/area-51, first two chapters with the results card. */
export const Default: Story = { args: article };

/** Without results there is no card. */
export const NoResults: Story = { args: { ...article, results: [] } };
