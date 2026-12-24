import type { Meta, StoryObj } from 'astrobook';
import BookingFormBlock from '@components/BookingFormBlock.astro';
import { enterpriseSectionProps, getStartedBookingFormProps } from './bookingForm/fixtures';

const meta: Meta<typeof BookingFormBlock> = {
  title: 'Booking Form Block',
  component: BookingFormBlock,
};

export default meta;
type Story = StoryObj<typeof BookingFormBlock>;

/** Live Get Started hero copy. The form column shows the "no form" placeholder (see fixtures). */
export const GetStartedHero: Story = {
  args: getStartedBookingFormProps,
};

/** Long copy: German-length heading and text wrap without overflow. */
export const LongCopy: Story = {
  args: {
    ...getStartedBookingFormProps,
    _key: 'longCopy',
    heading: 'ROLLER in 30 Sekunden: Ihre persönliche Produktdemo',
  },
};

/** Section layout: live /solutions/enterprise. Eyebrow, H2, bullets, copy centred on the form, no scheduler. */
export const Section: Story = {
  args: enterpriseSectionProps,
};

/** Section layout without eyebrow and text: the heading alone, still an H2. */
export const SectionHeadingOnly: Story = {
  args: { ...enterpriseSectionProps, _key: 'sectionHeadingOnly', eyebrow: undefined, body: undefined },
};
