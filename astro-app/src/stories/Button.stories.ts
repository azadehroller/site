import type { Meta, StoryObj } from 'astrobook';
import Button from '@components/foundation/Button.astro';

const meta: Meta<typeof Button> = {
  title: 'Foundation/Button',
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const PrimaryRed: Story = {
  args: { label: 'Button', href: '#', kind: 'primary', tone: 'red' },
};

export const PrimaryBlue: Story = {
  args: { label: 'Button', href: '#', kind: 'primary', tone: 'blue', icon: 'trailing' },
};

export const PrimaryNavy: Story = {
  args: { label: 'Button', href: '#', kind: 'primary', tone: 'navy' },
};

export const Tertiary: Story = {
  args: { label: 'Button', href: '#', kind: 'tertiary', tone: 'navy' },
};

export const Quaternary: Story = {
  args: {
    label: 'Button',
    href: '#',
    kind: 'quaternary',
    tone: 'navy',
    icon: 'outsideTrailing',
    iconTone: 'red',
  },
};

export const Icon: Story = {
  args: { label: 'Button', href: '#', kind: 'icon', tone: 'blue' },
};

export const Ghost: Story = {
  args: { label: 'Ghost', href: '#', kind: 'ghost', tone: 'navy' },
};

export const Disabled: Story = {
  args: { label: 'Button', kind: 'primary', tone: 'red', disabled: true },
};

/** Below 768px a label longer than the row wraps and the arrow stays beside it. */
export const LongLabel: Story = {
  args: {
    label: 'Learn more about the online ticketing system for trampoline parks',
    href: '#',
    kind: 'quaternary',
    tone: 'navy',
    icon: 'outsideTrailing',
    iconTone: 'red',
  },
};
