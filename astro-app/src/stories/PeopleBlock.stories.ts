import type { Meta, StoryObj } from 'astrobook';
import PeopleBlock from '@components/PeopleBlock.astro';
import { groups } from './webinar/fixtures';

const meta: Meta<typeof PeopleBlock> = {
  title: 'People',
  component: PeopleBlock,
};

export default meta;
type Story = StoryObj<typeof PeopleBlock>;

/** Live /party-parent-webinar: titled groups, photos in a glowing ring. */
export const Glow: Story = { args: { _key: 'glow', design: 'glow', groups } };

/** Live /business-growth-webinar: "Your hosts" cards. */
export const SoftCards: Story = { args: { _key: 'soft', design: 'softCards', groups: [groups[1]] } };

/** Live /from-airport-bowl-to-mega-city-webinar: "Your speakers" cards. */
export const OutlineCards: Story = { args: { _key: 'outline', design: 'outlineCards', groups: [groups[1]] } };
