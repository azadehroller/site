import type { Meta, StoryObj } from 'astrobook';
import CardGridBlock from '@components/CardGridBlock.astro';
import {
  adventureParksStoriesCardGridProps,
  apiPlansCardGridProps,
  enterpriseQuotesProps,
  enterpriseValueCardsProps,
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

/**
 * Live /solutions/enterprise "Built for your needs": image cards (#032663) on
 * dark blue (#011840), medium heading, white text and chevron links. 3 per
 * row from 56rem of block width, 2 from 36rem, 1 on phones.
 */
export const ImageCardsDark: Story = {
  args: enterpriseValueCardsProps,
};

/** Live /solutions/grow-your-business look: white image cards on soft blue, normal heading. The second card has no link. */
export const ImageCardsLight: Story = {
  args: {
    ...enterpriseValueCardsProps,
    _key: 'imageCardsLight',
    headingSize: 'normal',
    background: 'softBlue',
    cards: enterpriseValueCardsProps.cards?.map((card, index) => (index === 1 ? { ...card, link: null } : card)),
  },
};

/** Image cards with a missing picture, and German-length titles and links. */
export const ImageCardsLongCopy: Story = {
  args: {
    ...enterpriseValueCardsProps,
    _key: 'imageCardsLongCopy',
    cards: enterpriseValueCardsProps.cards?.map((card, index) => ({
      ...card,
      image: index === 0 ? null : card.image,
      title: `${card.title} – Benutzerfreundlichkeit für Freizeiteinrichtungen`,
      link: { label: 'Erfahren Sie mehr über die Plattform', href: card.link?.href },
    })),
  },
};

/**
 * Live /solutions/enterprise customer quotes: story style with a quoter name
 * and position on dark blue. The quote is a blockquote with a caption.
 */
export const QuotesDark: Story = {
  args: enterpriseQuotesProps,
};

/** Quotes on soft blue (live multi-venue and grow-your-business). First card: no logo, with a link; second: no position. */
export const QuotesLight: Story = {
  args: {
    ...enterpriseQuotesProps,
    _key: 'quotesLight',
    background: 'softBlue',
    paddingBottom: 'default',
    cards: enterpriseQuotesProps.cards?.map((card, index) =>
      index === 0
        ? { ...card, image: null, link: { label: 'Read the full story', href: '/customers/stories' } }
        : { ...card, image: adventureParksStoriesCardGridProps.cards?.[1]?.image, quoterPosition: undefined },
    ),
  },
};

/** Industry stories on dark blue: headline and link turn white. */
export const StoriesDark: Story = {
  args: { ...adventureParksStoriesCardGridProps, _key: 'storiesDark', background: 'darkBlue', paddingBottom: 'default' },
};

/** Plain style on dark blue: white text and links, the logo tiles stay light. */
export const PlainDark: Story = {
  args: { ...otaPartnersCardGridProps, _key: 'plainDark', background: 'darkBlue', paddingTop: 'default' },
};

/** White cards on dark blue keep their navy text. */
export const WhiteCardsDark: Story = {
  args: { ...apiPlansCardGridProps, _key: 'whiteCardsDark', background: 'darkBlue', linkStyle: 'arrow' },
};

/** Live /professional-services: navy title bar with an icon, text and a red button on white. */
export const TitleBar: Story = {
  args: {
    ...apiPlansCardGridProps,
    _key: 'titleBar',
    cardStyle: 'titleBar',
    // The last card has no label, so no bar.
    cards: apiPlansCardGridProps.cards?.map((card, index, all) =>
      index === all.length - 1 ? card : { ...card, label: 'New to ROLLER?' },
    ),
  },
};

/** Live /professional-services: resource cards with a picture on top and an arrow link. */
export const Resource: Story = {
  args: { ...adventureParksStoriesCardGridProps, _key: 'resource', cardStyle: 'resource', background: 'softBlue', paddingBottom: 'default' },
};
