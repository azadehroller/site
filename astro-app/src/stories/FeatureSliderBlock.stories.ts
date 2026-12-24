import type { Meta, StoryObj } from 'astrobook';
import FeatureSliderBlock from '@components/FeatureSliderBlock.astro';
import {
  enterpriseSliderProps,
  guestFeedbackSliderProps,
  mobileOrderingSliderProps,
  multiVenueSliderProps,
  posSlides,
  posSliderProps,
} from './featureSlider/fixtures';

const meta: Meta<typeof FeatureSliderBlock> = {
  title: 'Feature Slider',
  component: FeatureSliderBlock,
};

export default meta;
type Story = StoryObj<typeof FeatureSliderBlock>;

/**
 * Live /features/pos: soft blue, 16px text, 72px above the slides. Slides
 * crossfade every 5 seconds while the active tab's bar fills red; click a tab
 * to show its image (autoplay carries on). Keyboard focus inside the slider
 * pauses autoplay. The round button at the top right of the image pauses and
 * plays. With reduced motion turned on it starts paused until you press play.
 * From 1032px the tabs sit in three columns.
 */
export const Pos: Story = {
  args: posSliderProps,
};

/** Live /features/guest-feedback-software: white, long 18px text (from 768px), 72px above the slides. */
export const GuestFeedback: Story = {
  args: guestFeedbackSliderProps,
};

/** Live /features/mobile-food-and-beverage-ordering: no text, 24px above the slides. */
export const MobileOrdering: Story = {
  args: mobileOrderingSliderProps,
};

/** Live /features/multi-venue-management: no text, 24px above the slides. */
export const MultiVenue: Story = {
  args: multiVenueSliderProps,
};

/** Two slides, no eyebrow, no links (tabs keep title and text), small space above and below. */
export const TwoSlidesNoLinks: Story = {
  args: {
    ...posSliderProps,
    _key: 'twoSlides',
    eyebrow: undefined,
    paddingTop: 'small',
    paddingBottom: 'small',
    slides: posSlides.slice(0, 2).map((slide) => ({ ...slide, linkLabel: undefined, linkHref: undefined })),
  },
};

/** German-length copy: heading wraps, tab titles wrap, links stay aligned at the bottom. */
export const LongCopy: Story = {
  args: {
    ...posSliderProps,
    _key: 'longCopy',
    eyebrow: 'KASSENSYSTEM FÜR FREIZEITANLAGEN',
    heading: 'Kassentechnologie, die Ihrem Freizeitbetrieb jeden Tag wertvolle Zeit spart',
    text: 'Die flexible, leistungsstarke Kassen- und Ticketlösung von ROLLER hilft Ihnen, den Umsatz zu steigern, Zeit zu sparen und das Gästeerlebnis zu verbessern.',
    slides: posSlides.map((slide, index) => ({
      ...slide,
      title: ['Moderne, benutzerfreundliche Oberfläche', 'Begeistern Sie Ihre Gäste mit Rabatten', 'Cloudbasierter Komfort'][index],
      linkLabel: ['Rundgang starten', 'Jetzt loslegen', 'Weiterlesen'][index],
    })),
  },
};

/**
 * Light blue band (#F5F8FF), the slider background on the live industry
 * sub-pages.
 */
export const LightBlue: Story = {
  args: { ...posSliderProps, _key: 'lightBlue', background: 'lightBlue' },
};

/** Pale blue band (#EDF4FF, live FEC ticketing) with the medium 40px gap (live trampoline ticketing). */
export const PaleBlueMediumGap: Story = {
  args: { ...posSliderProps, _key: 'paleBlue', background: 'paleBlue', slidesGap: 'medium' },
};

/**
 * Live /solutions/enterprise: dark blue (#032663), medium heading, white text
 * and links, red tab titles. The eyebrow is light blue (live: red, 3.8:1).
 */
export const DarkBlue: Story = {
  args: enterpriseSliderProps,
};
