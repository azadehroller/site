/**
 * Single source of truth for the Embed block. Read by the component, the
 * story and the Sanity schema. Editors pick a service and paste an id, never
 * code or a URL, so nothing else can be loaded into the page.
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const EMBED_PROVIDERS = [
  { title: 'Wistia channel', value: 'wistiaChannel' },
  { title: 'Consensus demo', value: 'consensusDemo' },
] as const;

export const EMBED_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

export const EMBED_DEFAULTS = {
  paddingTop: 'default',
  paddingBottom: 'default',
} as const;

export const EMBED_LIMITS = { titleMax: 90 } as const;

export type EmbedProvider = (typeof EMBED_PROVIDERS)[number]['value'];
export type EmbedPadding = StandaloneTwoColumnPadding;

/** Unknown service: undefined, and the block renders nothing. */
export const resolveEmbedProvider = (value: string | null | undefined): EmbedProvider | undefined =>
  EMBED_PROVIDERS.find((option) => option.value === value)?.value;

/** Ids are letters and digits on both services ("2l49v3p0cj", "s6aa88137"). */
export const isEmbedId = (value: string | null | undefined): value is string =>
  typeof value === 'string' && /^[a-z0-9]{6,20}$/i.test(value);

export const resolveEmbedPadding = resolveStandaloneTwoColumnPadding;

export interface EmbedBlockProps {
  _type?: 'embedBlock';
  _key?: string;
  provider?: EmbedProvider;
  embedId?: string;
  /** Names the embed for screen readers. */
  title?: string;
  /** Also output the title as a visually hidden H1, for a page without another. */
  titleIsPageHeading?: boolean;
  paddingTop?: EmbedPadding;
  paddingBottom?: EmbedPadding;
  documentId?: string;
  documentType?: string;
}
