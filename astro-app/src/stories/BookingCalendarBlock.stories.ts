import type { Meta, StoryObj } from 'astrobook';
import BookingCalendarBlock from '@components/BookingCalendarBlock.astro';
import { bookingCalendarProps } from './landing/fixtures';

const meta: Meta<typeof BookingCalendarBlock> = {
  title: 'Booking Calendar',
  component: BookingCalendarBlock,
};

export default meta;
type Story = StoryObj<typeof BookingCalendarBlock>;

/** Live /loyalty-matters. */
export const Default: Story = {
  args: bookingCalendarProps,
};
