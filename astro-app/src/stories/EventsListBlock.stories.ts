import type { Meta, StoryObj } from 'astrobook';
import EventsListBlock from '@components/EventsListBlock.astro';
import { eventsListProps } from './eventsList/fixtures';

const meta: Meta<typeof EventsListBlock> = {
  title: 'Events List',
  component: EventsListBlock,
};

export default meta;
type Story = StoryObj<typeof EventsListBlock>;

/** Live /partners/qubicaamf, with the region filter. */
export const Default: Story = {
  args: eventsListProps,
};
