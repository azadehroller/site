import type { Meta, StoryObj } from 'astrobook';
import LocationsBlock from '@components/LocationsBlock.astro';
import { locationsProps } from './company/fixtures';

const meta: Meta<typeof LocationsBlock> = {
  title: 'Locations',
  component: LocationsBlock,
};

export default meta;
type Story = StoryObj<typeof LocationsBlock>;

/** Live /people-and-culture/careers-jobs. */
export const Default: Story = {
  args: locationsProps,
};

/** No map, badges or regions. */
export const TextOnly: Story = {
  args: { heading: locationsProps.heading, statement: locationsProps.statement },
};
