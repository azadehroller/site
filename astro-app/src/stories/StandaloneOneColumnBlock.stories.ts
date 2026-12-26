import type { Meta, StoryObj } from 'astrobook';
import StandaloneOneColumnBlock from '@components/StandaloneOneColumnBlock.astro';
import {
  backgroundImageProps,
  boxedPromoProps,
  customerStoryIntroProps,
  darkIntroProps,
  featuresHeroProps,
  formTwoColumnsProps,
  headingOnlyProps,
  heroH1Props,
  imageBelowProps,
  industriesIndexHeroProps,
  leftImageAboveProps,
  leftIntroProps,
  listProps,
  logoWallProps,
  partnerBandProps,
  softBlueButtonsProps,
  userReviewsIntroProps,
  videoButtonProps,
} from './standaloneOneColumn/fixtures';

const meta: Meta<typeof StandaloneOneColumnBlock> = {
  title: 'Standalone One Column Block',
  component: StandaloneOneColumnBlock,
};

export default meta;
type Story = StoryObj<typeof StandaloneOneColumnBlock>;

/** Live features index: red eyebrow, H2 and text, centred on white (the default). */
export const CentredUserReviews: Story = {
  args: userReviewsIntroProps,
};

/** Live features index: soft blue (#EBF2FE), runs into the carousel below (no bottom space). */
export const CentredCustomerStorySoftBlue: Story = {
  args: customerStoryIntroProps,
};

/** Left aligned with one arrow button: lines up with the page grid. */
export const LeftAligned: Story = {
  args: leftIntroProps,
};

/** Dark theme on navy, white eyebrow, red and white buttons. */
export const DarkNavy: Story = {
  args: darkIntroProps,
};

/** Soft blue with two buttons, centred. */
export const SoftBlueWithButtons: Story = {
  args: softBlueButtonsProps,
};

/** Second button plays a Wistia video in the shared popover. */
export const WithVideoButton: Story = {
  args: videoButtonProps,
};

/** Second button opens a Consensus demo in a dialog. */
export const WithConsensusButton: Story = {
  args: {
    ...videoButtonProps,
    _key: 'consensusButton',
    heading: { text: 'See ROLLER in action', level: 'h2' },
    buttons: [
      ...(videoButtonProps.buttons?.slice(0, 1) ?? []),
      { _key: 'demo', label: 'See a demo', style: 'outlined', action: 'consensus', consensusId: 's6aa88137' },
    ],
  },
};

/**
 * Live /features hero: centred, navy gradient (`--gradient-hero-navy`), H1 (40px, 48px
 * from 768px), extra large intro (24px), red "Get started" and white
 * "Watch demo" (Wistia popover).
 */
export const FeaturesHeroNavyGradient: Story = {
  args: featuresHeroProps,
};

/** Page hero as the H1 on dark blue, large intro. */
export const HeroH1: Story = {
  args: heroH1Props,
};

/** Decorative background image over light blue. */
export const WithBackgroundImage: Story = {
  args: backgroundImageProps,
};

/** Heading only (H3): blank eyebrow, empty body and an unlabeled button render nothing. */
export const HeadingOnly: Story = {
  args: headingOnlyProps,
};

/** H4 with a bulleted list and a link: the list stays left aligned inside the centred column. */
export const WithList: Story = {
  args: listProps,
};

/**
 * Boxed card with an image above (E3, DQ-9): live bowling QubicaAMF promo,
 * static. Dark blue card on light blue, logo lockup, H2 (40px, 24px below
 * 480px), live text with links, blue button.
 */
export const BoxedPromoImageAbove: Story = {
  args: boxedPromoProps,
};

/** Image below the text, full column width, between the text and the button. */
export const ImageBelow: Story = {
  args: imageBelowProps,
};

/** Left aligned with a small image above: the image sits on the start edge. */
export const LeftAlignedImageAbove: Story = {
  args: leftImageAboveProps,
};

/** Live industry sub-page closing text: 40px heading, navy button beside the text from 768px. */
export const ButtonBeside: Story = {
  args: {
    ...leftIntroProps,
    _key: 'buttonBeside',
    background: 'softBlue',
    heading: { text: 'Online ticketing in modern playcenters', level: 'h2', size: 'medium', wrap: 'fill' },
    buttons: [{ _key: 'demo', label: 'Get a demo', style: 'navy', link: { href: '#' } }],
    buttonPosition: 'beside',
  },
};

/** Live /industries hero: "Section" heading size on an H1 and "Wide" text (up to 1312px). */
export const IndustriesIndexHero: Story = {
  args: industriesIndexHeroProps,
};

/** "Large" heading size on an H1: live solution page heroes (57.6px at 1440, 35.56px on phones). */
export const LargeHeading: Story = {
  args: {
    ...featuresHeroProps,
    _key: 'largeHeading',
    heading: { ...featuresHeroProps.heading, size: 'large' },
  },
};

/** Live /industries logo wall: image only, joins the quote section above it. */
export const ImageOnlyLogoWall: Story = {
  args: logoWallProps,
};

/**
 * Live /industries/family-entertainment-centers closing section with its
 * HubSpot form in two columns. The form loads on production hosts only, so
 * Storybook shows the placeholder.
 */
export const FormTwoColumns: Story = {
  args: formTwoColumnsProps,
};

/** Form in one column (the default), centred copy, dark theme. */
export const FormStackedDark: Story = {
  args: {
    ...formTwoColumnsProps,
    _key: 'formStackedDark',
    theme: 'dark',
    background: 'navy',
    textColor: 'white',
    alignment: 'center',
    textWidth: 'normal',
    formLayout: undefined,
  },
};

/** The form document has no form ID (or was deleted): the block shows its text only. */
export const FormMissing: Story = {
  args: { ...formTwoColumnsProps, _key: 'formMissing', form: null },
};

/** Live /solutions partner band: card with the image beside the text from 1032px, pictures in and around the card. */
export const CardImageBeside: Story = {
  args: partnerBandProps,
};

/** The same card on a light background: dark blue text, no pictures, with buttons under the text. */
export const CardImageBesideLight: Story = {
  args: {
    ...partnerBandProps,
    _key: 'partnerBandLight',
    theme: 'light',
    background: 'white',
    textColor: 'dark',
    boxed: 'softBlue',
    surroundImage: undefined,
    backgroundImage: undefined,
    buttons: [{ _key: 'b1', label: 'About ROLLER', style: 'red', link: { href: '/about' } }],
  },
};

/** No image and no pictures: the text takes the whole card. */
export const CardImageBesideMissingImage: Story = {
  args: {
    ...partnerBandProps,
    _key: 'partnerBandNoImage',
    boxed: 'lightBlue',
    surroundImage: undefined,
    backgroundImage: undefined,
    image: undefined,
  },
};

/** Live /company-facts: 30px section headings (24px on phones). */
export const SmallHeading: Story = {
  args: { ...leftIntroProps, _key: 'smallHeading', heading: { text: 'Company overview', size: 'small' } },
};
