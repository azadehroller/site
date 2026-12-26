import type { Meta, StoryObj } from 'astrobook';
import EventAgendaBlock from '@components/EventAgendaBlock.astro';

const meta: Meta<typeof EventAgendaBlock> = {
  title: 'Event Agenda',
  component: EventAgendaBlock,
};

export default meta;
type Story = StoryObj<typeof EventAgendaBlock>;

const days = [
  ['Day 1', 'Tuesday', 'November 18'],
  ['Day 2', 'Wednesday', 'November 19'],
  ['Day 3', 'Thursday', 'November 20'],
  ['Day 4', 'Friday', 'November 21'],
].map(([label, weekday, date], index) => ({
  _key: `day-${index}`,
  label,
  weekday,
  date,
  items: [
    { _key: 'a', time: '10:00 AM', text: 'Meet the ROLLER team at booth #3047 from 10am-6pm' },
    { _key: 'b', time: '4:00 PM', text: 'Customer-only happy hour at the ROLLER booth from 4pm-6pm' },
  ],
}));

/** Live /iaapa-expo-orlando-2026. */
export const Accordion: Story = {
  args: {
    _key: 'accordion',
    design: 'accordion',
    eyebrow: 'Agenda',
    heading: 'Schedule Highlights',
    intro: 'Your day-by-day guide to IAAPA Expo, and where to find ROLLER on the show floor.',
    days,
    button: { label: 'Reserve My Seat', href: '#form' },
  },
};

/** Live /iaapaexpo2025. */
export const Cards: Story = {
  args: {
    _key: 'cards',
    design: 'cards',
    eyebrow: "What's on",
    heading: 'IAAPA Expo Key Events',
    note: '*Times subject to change',
    days,
  },
};
