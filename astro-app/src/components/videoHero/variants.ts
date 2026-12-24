import type { PortableTextBlock } from '@portabletext/types';
import type { StandaloneTwoColumnButton, StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';

export interface VideoHeroProps {
  _type?: 'videoHero';
  _key?: string;
  heading?: { title?: string; text?: PortableTextBlock[] | null } | null;
  /** Words of the title after which a new line starts. */
  headingBreakAfter?: string;
  logo?: StandaloneTwoColumnImage | null;
  showWatchButton?: boolean;
  watchLabel?: string;
  videoId?: string;
  /** The first is filled white, the second outlined. */
  buttons?: StandaloneTwoColumnButton[] | null;
  backgroundVideoUrl?: string;
  backgroundVideoWebmUrl?: string;
  posterImage?: StandaloneTwoColumnImage | null;
  posterAlt?: string;
  decorative?: boolean;
  focalPoint?: { x?: string; y?: string } | null;
  documentId?: string;
  documentType?: string;
}
