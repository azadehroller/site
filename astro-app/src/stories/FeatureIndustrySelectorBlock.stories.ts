import type { Meta, StoryObj } from 'astrobook';
import FeatureIndustrySelectorBlock from '@components/FeatureIndustrySelectorBlock.astro';
import {
  aiAssistantIndustrySelectorProps,
  cashlessIndustrySelectorProps,
  featureLinksSelectorProps,
  fullIndustries,
  industriesIndexSelectorProps,
} from './featureIndustrySelector/fixtures';

const meta: Meta<typeof FeatureIndustrySelectorBlock> = {
  title: 'Feature Industry Selector',
  component: FeatureIndustrySelectorBlock,
};

export default meta;
type Story = StoryObj<typeof FeatureIndustrySelectorBlock>;

/**
 * Live /features/ai-assistant: full list (19) on the wave background. From
 * 768px the industries are icon links (hover: white tile with a shadow).
 * Narrow the viewport below 768px: a labelled select and a "Discover" button
 * replace them; Discover with no choice shows the browser's "select an item"
 * message, otherwise it opens the chosen page.
 */
export const AiAssistantFullList: Story = {
  args: aiAssistantIndustrySelectorProps,
};

/** Live /features/cashless-wallets: short list (13) on the polygon background. */
export const CashlessShortList: Story = {
  args: cashlessIndustrySelectorProps,
};

/**
 * Compact card (live packages, pricing-strategy, guest-tabs): smaller heading
 * on phones, no gap above the industries, Medium space below.
 */
export const CompactShortList: Story = {
  args: {
    ...cashlessIndustrySelectorProps,
    _key: 'compactShortList',
    cardStyle: 'compact',
    paddingBottom: 'medium',
  },
};

/** No background image: the card sits on white. */
export const NoBackground: Story = {
  args: { ...aiAssistantIndustrySelectorProps, _key: 'noBackground', backgroundImage: null },
};

/** Heading and links only (no eyebrow, no text), small space above and below. */
export const HeadingOnly: Story = {
  args: {
    ...aiAssistantIndustrySelectorProps,
    _key: 'headingOnly',
    eyebrow: undefined,
    text: undefined,
    paddingTop: 'small',
    paddingBottom: 'small',
  },
};

/** German-length copy and labels: heading wraps, tiles grow and wrap. */
export const LongCopy: Story = {
  args: {
    ...aiAssistantIndustrySelectorProps,
    _key: 'longCopy',
    eyebrow: 'FÜR IHRE BRANCHE ZUGESCHNITTEN',
    heading: 'Finden Sie die Lösung, die zu Ihrem Freizeitbetrieb passt',
    text: 'Wählen Sie Ihre Branche und erfahren Sie, wie ROLLER Ihr Unternehmen beim Wachstum unterstützt.',
    pickerLabel: 'Wählen Sie Ihre Branche',
    buttonLabel: 'Entdecken',
    industryList: {
      _id: 'featureIndustryListFull',
      industries: fullIndustries.map((item, index) =>
        index % 4 === 0 ? { ...item, label: `${item.label} und Freizeitanlagen` } : item,
      ),
    },
  },
};

/**
 * Live /industries/adventure-parks-software "Explore all of ROLLER's
 * features": card style "Feature links" with the Feature links list (16
 * links and the list's "See all features" closing link) on light blue.
 * From 768px: 64px icons in 96px tiles, then the closing link. Below 768px
 * the 16 links are hidden and only "See all features" shows (works without
 * JS); there is no select.
 */
export const FeatureLinks: Story = {
  args: featureLinksSelectorProps,
};

/**
 * Live /industries/amusement-and-theme-parks-software and water-parks: the
 * same Feature links picker on the soft blue (#EBF2FE) band.
 */
export const FeatureLinksSoftBlue: Story = {
  args: { ...featureLinksSelectorProps, _key: 'featureLinksSoftBlue', background: 'softBlue' },
};

/**
 * Feature links style with a list that has no closing link: phones fall
 * back to the select and "Discover" button, so they always have a way on.
 */
export const FeatureLinksWithoutClosingLink: Story = {
  args: {
    ...featureLinksSelectorProps,
    _key: 'featureLinksNoClosing',
    industryList: { ...featureLinksSelectorProps.industryList, closingLink: null },
  },
};

/**
 * The Feature links list with the block's default phone label ("Select your
 * industry") and no closing link: below 768px the select is labelled
 * "Select a feature" instead, so it never names the wrong thing. The Studio
 * warns the editor to reword the label.
 */
export const FeatureLinksDefaultPickerLabel: Story = {
  args: {
    ...featureLinksSelectorProps,
    _key: 'featureLinksDefaultLabel',
    pickerLabel: 'Select your industry',
    industryList: { ...featureLinksSelectorProps.industryList, closingLink: null },
  },
};

/**
 * A closing link on a feature-page list (default card style): it shows under
 * the industries at every width; phones keep the select above it.
 */
export const DefaultWithClosingLink: Story = {
  args: {
    ...aiAssistantIndustrySelectorProps,
    _key: 'defaultClosing',
    industryList: {
      ...aiAssistantIndustrySelectorProps.industryList,
      closingLink: { label: 'See all industries', href: '/industries' },
    },
  },
};

/**
 * Live /industries (E7): dark card (`--blue-10`) with the index list. From
 * 1024px the text and the decorative graphic sit beside the links; from 768px
 * to 1023px the graphic is hidden and the links go under the text; below
 * 768px the select and "Discover" button replace the links. Hover: white tile
 * with dark text. Focus rings are white.
 */
export const DarkCardIndustriesIndex: Story = {
  args: industriesIndexSelectorProps,
};

/** Dark card without a side graphic: the text column stands alone. */
export const DarkCardWithoutGraphic: Story = {
  args: { ...industriesIndexSelectorProps, _key: 'darkNoGraphic', sideGraphic: null },
};
