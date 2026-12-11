import type { Meta, StoryObj } from 'astrobook';
import CardsCarouselBlock from '@components/CardsCarouselBlock.astro';
import {
  homepageCards,
  homepageCardsCarouselProps,
  lightCardsCarouselProps,
  longCopyCards,
} from './cardsCarousel/fixtures';

const meta: Meta<typeof CardsCarouselBlock> = {
  title: 'Cards Carousel Block',
  component: CardsCarouselBlock,
};

export default meta;
type Story = StoryObj<typeof CardsCarouselBlock>;

/** Live homepage: navy, H2 heading, three cards. Resize below 992px for the carousel and dots. */
export const HomepageWhatBringsYou: Story = {
  args: homepageCardsCarouselProps,
};

export const LightThemeWithEyebrow: Story = {
  args: lightCardsCarouselProps,
};

/** Two cards use two wider columns on desktop. */
export const TwoCards: Story = {
  args: {
    ...homepageCardsCarouselProps,
    _key: 'twoCards',
    cards: homepageCards.slice(0, 2),
  },
};

/** Six cards wrap to a second row on desktop. */
export const SixCards: Story = {
  args: {
    ...homepageCardsCarouselProps,
    _key: 'sixCards',
    cards: [
      ...homepageCards,
      ...homepageCards.map((card, index) => ({ ...card, _key: `more${index}` })),
    ],
  },
};

/** Without a section heading the card titles become H2s. */
export const NoHeading: Story = {
  args: {
    ...homepageCardsCarouselProps,
    _key: 'noHeading',
    heading: undefined,
  },
};

/** Longer, translated copy: the text slot grows instead of clipping. */
export const LongCopy: Story = {
  args: {
    ...homepageCardsCarouselProps,
    _key: 'longCopy',
    heading: { text: 'Was führt Sie heute zu ROLLER?', level: 'h2' },
    cards: longCopyCards,
  },
};

/** A card without a link renders as a plain card. */
export const WithoutLinks: Story = {
  args: {
    ...homepageCardsCarouselProps,
    _key: 'withoutLinks',
    cards: homepageCards.map((card) => ({ ...card, link: undefined })),
  },
};
