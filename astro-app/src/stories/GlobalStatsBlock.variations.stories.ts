import type { Meta, StoryObj } from 'astrobook';
import GlobalStatsVariantGrid from '@components/globalStats/GlobalStatsVariantGrid.astro';
import {
  englishGlobalStats,
  frenchGlobalStats,
  germanGlobalStats,
  homepageLiveGlobalStatsWithIcons,
} from './globalStats/fixtures';

const meta: Meta<typeof GlobalStatsVariantGrid> = {
  title: 'Global Stats/Variations',
  component: GlobalStatsVariantGrid,
};

export default meta;
type Story = StoryObj<typeof GlobalStatsVariantGrid>;

export const Languages: Story = {
  args: {
    items: [
      { label: 'English', content: englishGlobalStats },
      { label: 'German', content: germanGlobalStats },
      { label: 'French', content: frenchGlobalStats },
    ],
  },
};

/** Same data, two designs. German shows the card with longer copy and no icons. */
export const Designs: Story = {
  args: {
    items: [
      { label: 'Map (navy)', design: 'map', content: homepageLiveGlobalStatsWithIcons },
      { label: 'Card with icons', design: 'card', content: homepageLiveGlobalStatsWithIcons },
      { label: 'Card with icons: German, no icons set', design: 'card', content: germanGlobalStats },
      { label: 'Card with icons (feature pages)', design: 'cardFeature', content: homepageLiveGlobalStatsWithIcons },
    ],
  },
};
