import type { Meta, StoryObj } from 'astrobook';
import LegalTextBlock from '@components/LegalTextBlock.astro';
import { listsProps, tableAndSidebarProps } from './legalText/fixtures';

const meta: Meta<typeof LegalTextBlock> = {
  title: 'Legal Text Block',
  component: LegalTextBlock,
};

export default meta;
type Story = StoryObj<typeof LegalTextBlock>;

/** Typed clause numbers, bullets, letters and roman numerals, nested. */
export const Lists: Story = {
  args: listsProps,
};

/** Live /master-terms: links on the left, and a table that scrolls on phones. */
export const TableAndSidebar: Story = {
  args: tableAndSidebarProps,
};
