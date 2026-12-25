import type { Meta, StoryObj } from 'astrobook';
import LaunchHeroBlock from '@components/LaunchHeroBlock.astro';
import { heroProps } from './launch/fixtures';

const meta: Meta<typeof LaunchHeroBlock> = {
  title: 'Launch Hero',
  component: LaunchHeroBlock,
};

export default meta;
type Story = StoryObj<typeof LaunchHeroBlock>;

/** Live /product-launch/november-2025. */
export const WithVideo: Story = { args: heroProps };

/** Live /product-launch/november-2026: longer text across the page. */
export const WideText: Story = { args: { ...heroProps, _key: 'wide', textWidth: 'wide', sideLine2: '2026' } };

/** Live /product-launch. */
export const NoVideo: Story = { args: { ...heroProps, _key: 'index', sideLine1: 'New in', sideLine2: 'ROLLER', video: null } };
