import type { Meta, StoryObj } from 'astrobook';
import GlobalStatsVariantGrid from '@components/globalStats/GlobalStatsVariantGrid.astro';
import {
  englishGlobalStats,
  frenchGlobalStats,
  germanGlobalStats,
  homepageLiveGlobalStatsWithIcons,
} from './globalStats/fixtures';
import { GLOBAL_STATS_PADDINGS } from '@components/globalStats/options';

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

/** Same data, every design. German shows the card with longer copy and no icons. */
export const Designs: Story = {
  args: {
    items: [
      { label: 'Map (navy)', design: 'map', content: homepageLiveGlobalStatsWithIcons },
      { label: 'Card with icons', design: 'card', content: homepageLiveGlobalStatsWithIcons },
      { label: 'Card with icons: German, no icons set', design: 'card', content: germanGlobalStats },
      { label: 'Card with icons (feature pages)', design: 'cardFeature', content: homepageLiveGlobalStatsWithIcons },
      { label: 'Card with icons (industry sub-pages)', design: 'cardIndustry', content: homepageLiveGlobalStatsWithIcons },
    ],
  },
};

/** Optional space above on the feature-page card; the first item has none set. */
export const SpaceAbove: Story = {
  args: {
    items: [
      { label: 'Not set', design: 'cardFeature', content: homepageLiveGlobalStatsWithIcons },
      ...GLOBAL_STATS_PADDINGS.map((padding) => ({
        label: `Space above: ${padding.title}`,
        design: 'cardFeature' as const,
        paddingTop: padding.value,
        content: homepageLiveGlobalStatsWithIcons,
      })),
    ],
  },
};
