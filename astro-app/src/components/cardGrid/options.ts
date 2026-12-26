/**
 * Single source of truth for Card Grid options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * A general section: optional eyebrow, an H2 and text, then up to 4 cards per
 * row. Each card can carry an icon or logo, a small label, a title, text and
 * one link. Two live sections use it today:
 *   - /features/api-integrations "API Subscription Plans": white rounded
 *     cards, centred (plan name in red capitals, calls per month, red
 *     "Get started" button), heading centred.
 *   - /features/channel-management "Meet our OTA partners": no card chrome,
 *     a 64px logo tile, the partner name in bold running into its
 *     description, a navy "Learn more" arrow link, heading on the left.
 *   - /industries/* "We work with the best in the business" (story style):
 *     two customer stories, each with a red rule on the left, a 148 x 80
 *     logo, an extra-bold headline and a navy link with a red arrow circle.
 *   - /solutions/* "Built for your needs" (image style): a wide image on top
 *     of a rounded card, title, text and a chevron link; and "Happier guests =
 *     happier operators" (story style with a quoter): logo, quote, name and
 *     position.
 *
 * Every visual difference between them is a constrained choice here, so
 * editors pick a style and never set colours or sizes.
 *
 * Section spacing reuses the Standalone Two Column steps (default 80px,
 * small 40px, none) so the block lines up with the rows around it.
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export const CARD_GRID_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/**
 * Card style.
 * - card: white card, 32px radius, soft shadow, everything centred; the title
 *   is red capitals (live API plan cards).
 * - plain: no card, left aligned, the image sits in a 64px light blue tile;
 *   the title is navy and bold (live OTA partner list).
 * - story: no card, a 2px red rule on the left, the logo at 148 x 80
 *   (contained), an 18px extra-bold headline and a navy link with a red
 *   arrow circle (live industry proof strip, quote module). Without a logo
 *   the headline moves to the top. The link style setting does not apply.
 *   With a quoter name the headline is a customer quote (live /solutions).
 * - image: 32px radius card, white (#032663 on dark blue), a 416 x 220 image
 *   across the top, 24px title, text and a chevron link (live /solutions).
 *   The link style setting does not apply.
 * - titleBar: white 32px radius card; the label is the text of a navy bar
 *   across the top, then icon, bold title, text and a red button (live
 *   /professional-services). The only style that works without a section
 *   heading.
 * - resource: the white card, centred, with a 40px navy title and a navy link
 *   with a red arrow circle before it (live /professional-services "Answers
 *   to all your questions"). The link style setting does not apply.
 */
export const CARD_GRID_CARD_STYLES = [
  { title: 'White card, centred', value: 'card' },
  { title: 'Plain, left aligned', value: 'plain' },
  { title: 'Story (logo, headline, link)', value: 'story' },
  { title: 'Image card, left aligned', value: 'image' },
  { title: 'Card with a navy title bar', value: 'titleBar' },
  { title: 'Resource card, centred (large navy title)', value: 'resource' },
] as const;

/** Cards per row on wide screens. Phones always show one, tablets two. */
export const CARD_GRID_COLUMNS = [
  { title: '2', value: '2' },
  { title: '3', value: '3' },
  { title: '4', value: '4' },
] as const;

/** Heading, eyebrow and text alignment (live: centred on api-integrations, left on channel-management). */
export const CARD_GRID_HEADING_ALIGNS = [
  { title: 'Left', value: 'left' },
  { title: 'Centred', value: 'center' },
] as const;

/**
 * Size of the H2 and its eyebrow. Normal: 48px (28px on phones), 18px
 * eyebrow. Medium: 40px (26px on phones), 16px eyebrow (live
 * /solutions/enterprise and /solutions/multi-venue value cards).
 */
export const CARD_GRID_HEADING_SIZES = [
  { title: 'Normal (48px)', value: 'normal' },
  { title: 'Medium (40px)', value: 'medium' },
] as const;

/**
 * Plain style only: where the title sits.
 * - above: its own line above the text (18px, extra bold).
 * - inline: runs into the text, "Viator: A Tripadvisor company…" (live
 *   channel-management).
 */
export const CARD_GRID_TITLE_PLACEMENTS = [
  { title: 'Above the text', value: 'above' },
  { title: 'At the start of the text', value: 'inline' },
] as const;

/**
 * How card links look. One choice for the whole grid so the cards match.
 * - button: red pill (live "Get started").
 * - arrow: navy text link with an arrow (live "Learn more").
 */
export const CARD_GRID_LINK_STYLES = [
  { title: 'Red button', value: 'button' },
  { title: 'Navy link with arrow', value: 'arrow' },
] as const;

/**
 * Section backgrounds. Both live sections sit on soft blue (#EBF2FE,
 * --blue-95). Dark blue (#011840, --blue-10) is the live /solutions band: it
 * switches the section to white text and links, and image cards to #032663.
 */
export const CARD_GRID_BACKGROUNDS = [
  { title: 'Soft blue (#EBF2FE)', value: 'softBlue' },
  { title: 'Light blue (#F5F8FF)', value: 'lightBlue' },
  { title: 'White', value: 'white' },
  { title: 'Dark blue (#011840), white text', value: 'darkBlue' },
] as const;

const CARD_GRID_DARK_BACKGROUNDS: readonly string[] = ['darkBlue'];

/** Editor limits, shared by schema validation and the component. */
export const CARD_GRID_LIMITS = {
  eyebrowMax: 60,
  headingMax: 90,
  /** Soft limit: longer text still renders. */
  textRecommendedMax: 300,
  cardsMin: 1,
  /** Three rows of four. More stops reading as one section. */
  cardsMax: 12,
  labelMax: 30,
  titleMax: 60,
  /**
   * Story style only: some live headlines are customer quotes, up to 182
   * characters (go-karting, Gridline Racing).
   */
  storyTitleMax: 200,
  /** Soft limit: live's longest card text is about 110 characters. */
  cardTextRecommendedMax: 200,
  quoterNameMax: 60,
  /** Live's longest is 53 characters ("VP of Internal Operations, Alpha Group Altitude Parks"). */
  quoterPositionMax: 100,
  /** Live story links reach 36 characters (skating rink: "Read more about Pigeon's Roller Rink"). */
  linkLabelMax: 40,
} as const;

/** Icon or logo box: 64px on live (OTA tiles); raster files get a 2x source. */
export const CARD_GRID_IMAGE_SIZE = 64;

/** Story style logo box on live: 148 x 80, logo contained; raster files get a 2x source. */
export const CARD_GRID_STORY_LOGO_SIZE = { width: 148, height: 80 } as const;

/** Image style: the picture's shape on live (416 x 220, cropped to fill). */
export const CARD_GRID_CARD_IMAGE_SIZE = { width: 416, height: 220 } as const;

export const CARD_GRID_DEFAULTS = {
  cardStyle: 'card',
  columns: '4',
  headingAlign: 'center',
  headingSize: 'normal',
  titlePlacement: 'above',
  linkStyle: 'button',
  background: 'softBlue',
  paddingTop: 'default',
  paddingBottom: 'default',
} as const;

export type CardGridCardStyle = OptionValue<typeof CARD_GRID_CARD_STYLES>;
export type CardGridColumns = OptionValue<typeof CARD_GRID_COLUMNS>;
export type CardGridHeadingAlign = OptionValue<typeof CARD_GRID_HEADING_ALIGNS>;
export type CardGridHeadingSize = OptionValue<typeof CARD_GRID_HEADING_SIZES>;
export type CardGridTitlePlacement = OptionValue<typeof CARD_GRID_TITLE_PLACEMENTS>;
export type CardGridLinkStyle = OptionValue<typeof CARD_GRID_LINK_STYLES>;
export type CardGridBackground = OptionValue<typeof CARD_GRID_BACKGROUNDS>;
export type CardGridPadding = StandaloneTwoColumnPadding;

function resolveOption<T extends readonly { value: string }[]>(
  list: T,
  value: string | null | undefined,
  fallback: OptionValue<T>,
): OptionValue<T> {
  return list.some((option) => option.value === value) ? (value as OptionValue<T>) : fallback;
}

export const resolveCardGridCardStyle = (value: string | null | undefined): CardGridCardStyle =>
  resolveOption(CARD_GRID_CARD_STYLES, value, CARD_GRID_DEFAULTS.cardStyle);

export const resolveCardGridColumns = (value: string | null | undefined): CardGridColumns =>
  resolveOption(CARD_GRID_COLUMNS, value, CARD_GRID_DEFAULTS.columns);

export const resolveCardGridHeadingAlign = (value: string | null | undefined): CardGridHeadingAlign =>
  resolveOption(CARD_GRID_HEADING_ALIGNS, value, CARD_GRID_DEFAULTS.headingAlign);

export const resolveCardGridHeadingSize = (value: string | null | undefined): CardGridHeadingSize =>
  resolveOption(CARD_GRID_HEADING_SIZES, value, CARD_GRID_DEFAULTS.headingSize);

export const resolveCardGridTitlePlacement = (value: string | null | undefined): CardGridTitlePlacement =>
  resolveOption(CARD_GRID_TITLE_PLACEMENTS, value, CARD_GRID_DEFAULTS.titlePlacement);

export const resolveCardGridLinkStyle = (value: string | null | undefined): CardGridLinkStyle =>
  resolveOption(CARD_GRID_LINK_STYLES, value, CARD_GRID_DEFAULTS.linkStyle);

export const resolveCardGridBackground = (value: string | null | undefined): CardGridBackground =>
  resolveOption(CARD_GRID_BACKGROUNDS, value, CARD_GRID_DEFAULTS.background);

export const isCardGridDarkBackground = (background: CardGridBackground): boolean =>
  CARD_GRID_DARK_BACKGROUNDS.includes(background);

export const resolveCardGridPadding = resolveStandaloneTwoColumnPadding;
