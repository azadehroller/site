import type { Meta, StoryObj } from 'astrobook';
import EventSignupBlock from '@components/EventSignupBlock.astro';

const meta: Meta<typeof EventSignupBlock> = {
  title: 'Event Sign-up',
  component: EventSignupBlock,
};

export default meta;
type Story = StoryObj<typeof EventSignupBlock>;

/** Live /events/iaapaexpo2024. Outside production hosts the popup shows a placeholder. */
export const Default: Story = {
  args: {
    _key: 'signup',
    eyebrow: 'Don’t miss out',
    heading: 'Your chance to win guest passes to IAAPA Expo 2024',
    text: 'For your chance to score free passes, simply fill out the form below, and we’ll notify the lucky winners.',
    button: {
      label: 'Get your tickets',
      style: 'red',
      action: 'form',
      form: { name: 'Guest passes', portalId: '3375779', formId: 'story' },
    },
  },
};
