export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type { BlockLink } from '../foundation/blockLink';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { HubspotFormRef } from '../webinar/variants';
import type { StoryClosingAction } from './options';

interface EditableBlock {
  _key?: string;
  documentId?: string;
  documentType?: string;
}

export interface StoryHeroProps extends EditableBlock {
  _type?: 'storyHeroBlock';
  /** The page H1. */
  heading?: string;
  text?: string;
  watchLabel?: string;
  /** Wistia ID of the full video. */
  videoId?: string;
  /** Shown over the video when it ends. */
  endMessage?: string;
  endButton?: BlockLink | null;
  posterImage?: StandaloneTwoColumnImage | null;
  backgroundVideoUrl?: string;
  backgroundVideoWebmUrl?: string;
}

export interface StoryGalleryProps extends EditableBlock {
  _type?: 'storyGalleryBlock';
  images?: (StandaloneTwoColumnImage & { _key?: string })[] | null;
}

export interface StoryQuote {
  _type: 'storyQuote';
  _key?: string;
  text?: string;
  name?: string;
  role?: string;
}

export interface StoryChapter {
  _key?: string;
  label?: string;
  heading?: string;
  anchorId?: string;
  /** Paragraphs, H3s and lists, with quotes in between. */
  body?: (PortableTextBlock | StoryQuote)[] | null;
}

export interface StoryFigure {
  _key?: string;
  figure?: string;
  label?: string;
}

export interface StoryArticleProps extends EditableBlock {
  _type?: 'storyArticleBlock';
  chapters?: StoryChapter[] | null;
  resultsHeading?: string;
  results?: StoryFigure[] | null;
}

export interface StorySupportItem {
  _key?: string;
  icon?: StandaloneTwoColumnImage | null;
  title?: string;
  text?: string;
}

export interface StorySupportProps extends EditableBlock {
  _type?: 'storySupportBlock';
  eyebrow?: string;
  heading?: string;
  items?: StorySupportItem[] | null;
  stats?: StoryFigure[] | null;
}

export interface StoryClosingProps extends EditableBlock {
  _type?: 'storyClosingBlock';
  eyebrow?: string;
  heading?: string;
  text?: string;
  action?: StoryClosingAction;
  button?: BlockLink | null;
  form?: HubspotFormRef | null;
  /** Shown in place of the form once it is sent. Unset: as set in HubSpot. */
  thanksMessage?: string;
}
