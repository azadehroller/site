import type { Meta, StoryObj } from 'astrobook';
import ServiceTableBlock from '@components/ServiceTableBlock.astro';
import { serviceTableProps } from './serviceTable/fixtures';

const meta: Meta<typeof ServiceTableBlock> = {
  title: 'Service Tables',
  component: ServiceTableBlock,
};

export default meta;
type Story = StoryObj<typeof ServiceTableBlock>;

/** Live /professional-services/implementation: a price row, a linked row and small print. */
export const Default: Story = {
  args: serviceTableProps,
};
