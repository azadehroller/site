import type { Meta, StoryObj } from 'astrobook';
import CardGridBlock from '@components/CardGridBlock.astro';
import {
  adventureParksStoriesCardGridProps,
  apiPlansCardGridProps,
  otaPartnersCardGridProps,
} from './cardGrid/fixtures';

const meta: Meta<typeof CardGridBlock> = {
  title: 'Card Grid',
  component: CardGridBlock,
};

export default meta;
type Story = StoryObj<typeof CardGridBlock>;

/**
 * Live /features/api-integrations: white cards, centred, red plan names, red
 * "Get started" buttons on soft blue. 4 per row from 56rem of block width,
 * 2 from 36rem, 1 on phones.
 */
export const ApiPlans: Story = {
  args: apiPlansCardGridProps,
};

/**
 * Live /features/channel-management: plain style, logo tiles, the partner
 * name in bold running into its description, navy "Learn more" arrow links,
 * heading on the left, no space above. The intro link is underlined.
 */
export const OtaPartners: Story = {
  args: otaPartnersCardGridProps,
};

/** Plain style with the title on its own line (18px, extra bold). */
export const PlainTitleAbove: Story = {
  args: { ...otaPartnersCardGridProps, _key: 'plainTitleAbove', titlePlacement: 'above', paddingTop: 'default' },
};

/** Three cards with 4 per row: the short row centres in the white card style. */
export const ShortRowCentred: Story = {
  args: {
    ...apiPlansCardGridProps,
    _key: 'shortRow',
    cards: apiPlansCardGridProps.cards?.slice(0, 3),
  },
};

/** Three per row, label on each card, arrow links, white background. */
export const ThreeColumnsWithLabels: Story = {
  args: {
    ...apiPlansCardGridProps,
    _key: 'threeColumns',
    columns: '3',
    background: 'white',
    linkStyle: 'arrow',
    cards: apiPlansCardGridProps.cards?.slice(0, 3).map((card, index) => ({
      ...card,
      label: index === 1 ? 'Most popular' : 'Add-on',
    })),
  },
};

/** German-length copy: long titles, text and button labels wrap inside the cards. */
export const LongCopy: Story = {
  args: {
    ...apiPlansCardGridProps,
    _key: 'longCopy',
    heading: 'API-Abonnementpläne für Ihre Freizeiteinrichtung',
    cards: apiPlansCardGridProps.cards?.map((card) => ({
      ...card,
      title: `${card.title} Unternehmenspaket`,
      text: `${card.text} (inklusive Webhooks und Sandbox-Zugang)`,
      link: { label: 'Jetzt kostenlos starten', href: '/get-started' },
    })),
  },
};

/**
 * Live /industries/adventure-parks-software "We work with the best in the
 * business": story style, two per row, heading left, light blue, no space
 * below (the review badges block follows on live). Each card: 2px red rule,
 * 148 x 80 logo (empty alt: the headline names the customer), 18px
 * extra-bold headline (H3), navy
 * link with a red arrow circle described by the headline.
 */
export const IndustryStories: Story = {
  args: adventureParksStoriesCardGridProps,
};

/**
 * Live bowling, FEC and go-karting have cards without a logo or a link
 * (DQ-5a): the headline moves to the top, and a card without a link ends at
 * its headline. Space below Default here.
 */
export const StoriesMissingLogoOrLink: Story = {
  args: {
    ...adventureParksStoriesCardGridProps,
    _key: 'storiesMissing',
    paddingBottom: 'default',
    cards: adventureParksStoriesCardGridProps.cards?.map((card, index) =>
      index === 0 ? { ...card, image: null } : { ...card, link: null },
    ),
  },
};

/** German-length headlines and link labels wrap inside the story cards. */
export const StoriesLongCopy: Story = {
  args: {
    ...adventureParksStoriesCardGridProps,
    _key: 'storiesLongCopy',
    paddingBottom: 'default',
    cards: adventureParksStoriesCardGridProps.cards?.map((card) => ({
      ...card,
      title: `${card.title} – und spart dabei jede Woche viele Stunden Verwaltungsaufwand`,
      link: { label: 'Die ganze Geschichte lesen', href: card.link?.href },
    })),
  },
};
