import type { Meta, StoryObj } from 'astrobook';
import PartnerDirectoryBlock from '@components/PartnerDirectoryBlock.astro';
import { allFiltersProps, longAndMissingProps, partnerDirectoryProps } from './partnerDirectory/fixtures';

const meta: Meta<typeof PartnerDirectoryBlock> = {
  title: 'Partner Directory',
  component: PartnerDirectoryBlock,
};

export default meta;
type Story = StoryObj<typeof PartnerDirectoryBlock>;

/** Live /integrations. Only filters that partners have values for show. */
export const Default: Story = {
  args: partnerDirectoryProps,
};

/** Sample data: every filter, 68 partners on three pages. */
export const AllFilters: Story = {
  args: allFiltersProps,
};

/** Long copy, and partners with most fields empty. */
export const LongAndMissingContent: Story = {
  args: longAndMissingProps,
};
