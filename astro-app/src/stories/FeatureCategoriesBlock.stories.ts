import type { Meta, StoryObj } from 'astrobook';
import FeatureCategoriesBlock from '@components/FeatureCategoriesBlock.astro';
import {
  aiForAttractions,
  featureCategoriesProps,
  increaseRevenue,
  serveYourGuests,
} from './featureCategories/fixtures';

const meta: Meta<typeof FeatureCategoriesBlock> = {
  title: 'Feature Categories',
  component: FeatureCategoriesBlock,
};

export default meta;
type Story = StoryObj<typeof FeatureCategoriesBlock>;

/**
 * Live roller.software/features "Explore all ROLLER features": 5 groups and
 * 29 cards on the white-to-blue wash. Below 640px each group except AI shows
 * only its heading and a red "Show more" pill; from 640px every card shows.
 */
export const LiveFeaturesIndex: Story = {
  args: featureCategoriesProps,
};

/** One "beside" group: heading on the left, cards on the right from 1024px; no pill on phones. */
export const HeadingBeside: Story = {
  args: { ...featureCategoriesProps, _key: 'beside', eyebrow: undefined, groups: [aiForAttractions] },
};

/** The biggest live group (11 cards): 1 / 2 / 4 per row, short last row stays left. */
export const ElevenCards: Story = {
  args: { ...featureCategoriesProps, _key: 'eleven', groups: [increaseRevenue] },
};

/** Collapse off on a stacked group: phones show every card, no pill. White background, small spacing. */
export const NoCollapse: Story = {
  args: {
    ...featureCategoriesProps,
    _key: 'noCollapse',
    background: 'white',
    paddingTop: 'small',
    paddingBottom: 'small',
    groups: [{ ...serveYourGuests, collapseOnPhones: false }],
  },
};

/** German-length copy: long headings, card titles and link labels wrap inside the cards. */
export const LongCopy: Story = {
  args: {
    ...featureCategoriesProps,
    _key: 'longCopy',
    heading: 'Entdecken Sie alle Funktionen von ROLLER für Ihre Freizeiteinrichtung',
    groups: [
      {
        ...serveYourGuests,
        heading: 'Bieten Sie Ihren Gästen unvergessliche Erlebnisse',
        cards: serveYourGuests.cards?.map((card) => ({
          ...card,
          title: `${card.title} und Besuchermanagement`,
          linkLabel: `Weitere Informationen zu ${card.title}`,
        })),
      },
    ],
  },
};

/** Cards without icons or links still line up. */
export const TextOnlyCards: Story = {
  args: {
    ...featureCategoriesProps,
    _key: 'textOnly',
    groups: [
      {
        ...serveYourGuests,
        cards: serveYourGuests.cards?.map(({ _key, title, text }) => ({ _key, title, text })),
      },
    ],
  },
};
