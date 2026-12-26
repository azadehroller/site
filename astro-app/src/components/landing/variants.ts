export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { StandaloneTwoColumnPadding } from '../standaloneTwoColumn/options';
import type { BlockLink } from '../foundation/blockLink';
import type { BookingSchedulerSettings } from '../bookingForm/variants';
import type {
  ImageCardColumn,
  LandingHeadingLevel,
  MonthlyFeaturesLook,
  RollupBandBackground,
  RollupBandButtonColour,
  StoryStatsBackground,
} from './options';

interface LandingBlockBase {
  _key?: string;
  documentId?: string;
  documentType?: string;
}

interface SectionSpace {
  paddingTop?: StandaloneTwoColumnPadding;
  paddingBottom?: StandaloneTwoColumnPadding;
}

export interface SectionCopyFields {
  eyebrow?: string;
  heading?: string;
  body?: PortableTextBlock[] | null;
}

export interface RollupHeroProps extends LandingBlockBase {
  _type?: 'rollupHeroBlock';
  strip?: boolean;
  /** Fixed heights with the sides cropped, and white space below (2025). */
  cropped?: boolean;
  image?: StandaloneTwoColumnImage;
  mobileImage?: StandaloneTwoColumnImage;
  backgroundImage?: StandaloneTwoColumnImage;
}

export interface MonthlyFeature {
  _key?: string;
  month?: string;
  title?: string;
  icon?: StandaloneTwoColumnImage;
  href?: string;
}

export interface MonthlyFeaturesProps extends LandingBlockBase, SectionCopyFields {
  _type?: 'monthlyFeaturesBlock';
  headingLevel?: LandingHeadingLevel;
  look?: MonthlyFeaturesLook;
  items?: MonthlyFeature[] | null;
}

export interface ImageCard {
  _key?: string;
  column?: ImageCardColumn;
  image?: StandaloneTwoColumnImage;
  mobileImage?: StandaloneTwoColumnImage;
}

export interface ImageCardsProps extends LandingBlockBase, SectionCopyFields, SectionSpace {
  _type?: 'imageCardsBlock';
  cards?: ImageCard[] | null;
  confetti?: boolean;
}

export interface StoryStat {
  _key?: string;
  brand?: string;
  number?: string;
  /** The link's label is what the figure measures; a line break typed in the Studio is kept. */
  link?: BlockLink;
}

export interface StoryStatsProps extends LandingBlockBase, SectionCopyFields, SectionSpace {
  _type?: 'storyStatsBlock';
  background?: StoryStatsBackground;
  items?: StoryStat[] | null;
}

export interface RollupBandProps extends LandingBlockBase, SectionCopyFields {
  _type?: 'rollupBandBlock';
  background?: RollupBandBackground;
  backgroundImage?: StandaloneTwoColumnImage;
  hideBackgroundImageOnPhones?: boolean;
  badges?: (StandaloneTwoColumnImage & { _key?: string })[] | null;
  button?: BlockLink;
  buttonColour?: RollupBandButtonColour;
  /** Under the text instead of beside it. */
  buttonBelow?: boolean;
  /** Centred from 768px, with the badges under the text at logo size. */
  centred?: boolean;
  phoneHeading?: string;
  phoneButton?: BlockLink;
}

export interface BookingCalendarProps extends LandingBlockBase, SectionCopyFields {
  _type?: 'bookingCalendarBlock';
  calendarHeading?: string;
  calendar?: Pick<BookingSchedulerSettings, 'regions' | 'defaultRegion'> | null;
}
