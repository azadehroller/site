import type { Meta, StoryObj } from 'astrobook';
import LegalNoticeBlock from '@components/LegalNoticeBlock.astro';
import { capitalLegalNoticeProps } from './legalNotice/fixtures';

const meta: Meta<typeof LegalNoticeBlock> = {
  title: 'Legal Notice',
  component: LegalNoticeBlock,
};

export default meta;
type Story = StoryObj<typeof LegalNoticeBlock>;

/**
 * Live /features/capital: white card, red eyebrow, H2, intro line, a rule,
 * five regions (bold name, then text) and the closing paragraph. No space
 * above (live), 80px below. Text grows to 18px from 992px.
 */
export const Capital: Story = {
  args: capitalLegalNoticeProps,
};

/** Heading and regions only, with default space above. */
export const Minimal: Story = {
  args: {
    ...capitalLegalNoticeProps,
    _key: 'minimal',
    eyebrow: undefined,
    intro: undefined,
    closingText: undefined,
    paddingTop: 'default',
  },
};
