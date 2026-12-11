import type { Meta, StoryObj } from 'astrobook';
import GlobalStatsBlock from '@components/GlobalStatsBlock.astro';
import {
  englishGlobalStats,
  frenchGlobalStats,
  germanGlobalStats,
  homepageLiveGlobalStats,
  homepageLiveGlobalStatsWithIcons,
} from './globalStats/fixtures';

const meta: Meta<typeof GlobalStatsBlock> = {
  title: 'Global Stats',
  component: GlobalStatsBlock,
};

export default meta;
type Story = StoryObj<typeof GlobalStatsBlock>;

export const English: Story = {
  args: {
    language: 'en',
    content: englishGlobalStats,
  },
};

export const German: Story = {
  args: {
    language: 'de',
    content: germanGlobalStats,
  },
};

export const French: Story = {
  args: {
    language: 'fr',
    content: frenchGlobalStats,
  },
};

/**
 * Live homepage (section 8): "Card with icons" design with the copy and icons
 * written to the drafts.globalStats document.
 */
export const HomepageLive: Story = {
  args: {
    language: 'en',
    design: 'card',
    content: homepageLiveGlobalStatsWithIcons,
  },
};

/** The same live data in the "Map (navy)" design: icons are ignored. */
export const HomepageLiveMap: Story = {
  args: {
    language: 'en',
    design: 'map',
    content: homepageLiveGlobalStatsWithIcons,
  },
};

/** Card design when no stat has an icon: no empty icon row is reserved. */
export const CardWithoutIcons: Story = {
  args: {
    language: 'en',
    design: 'card',
    content: homepageLiveGlobalStats,
  },
};
