import type { Meta, StoryObj } from 'astrobook';
import EventPartnerCardsBlock from '@components/EventPartnerCardsBlock.astro';

const meta: Meta<typeof EventPartnerCardsBlock> = {
  title: 'Event Partner Cards',
  component: EventPartnerCardsBlock,
};

export default meta;
type Story = StoryObj<typeof EventPartnerCardsBlock>;

const logo = (name: string) => ({
  alt: name,
  asset: {
    url: `data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="64"><text y="42" font-family="sans-serif" font-size="28" fill="white">${name}</text></svg>`,
    )}`,
  },
});

/** Live /iaapa-expo-orlando-2026. */
export const Default: Story = {
  args: {
    _key: 'partners',
    heading: 'Come meet our partners',
    partners: ['Partner one', 'Partner two', 'Partner three', 'Partner four', 'Partner five'].map((name, index) => ({
      _key: `partner-${index}`,
      logo: logo(name),
      text: 'One line about what this partner does for attraction venues.',
      href: 'https://example.com',
    })),
  },
};
