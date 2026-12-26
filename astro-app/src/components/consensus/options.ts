/**
 * Consensus demos (play.goconsensus.com) opened in a dialog by a button or
 * link. Read by the components, the browser script and the Sanity schemas.
 * Imports nothing: the block options files import this one, so an import back
 * would be circular.
 */

/** The button action that opens a demo. Blocks add it to their own action list. */
export const CONSENSUS_ACTION = { title: 'Open a Consensus demo', value: 'consensus' } as const;

/** Buttons that only link or open a demo. An unset action is a link. */
export const LINK_OR_CONSENSUS_ACTIONS = [
  { title: 'Open a link', value: 'link' },
  CONSENSUS_ACTION,
] as const;

export type LinkOrConsensusAction = (typeof LINK_OR_CONSENSUS_ACTIONS)[number]['value'];

/** Same rule as `isEmbedId` in embed/options.ts. */
const DEMO_ID_PATTERN = /^[a-z0-9]{6,20}$/i;

export const consensusDemoUrl = (id: string): string => `https://play.goconsensus.com/${id}`;

/** The demo ID from an ID or a full Consensus link; undefined when it is neither. */
export function parseConsensusId(value: string | null | undefined): string | undefined {
  const id = (value ?? '')
    .trim()
    .replace(/^(?:https?:)?(?:\/\/)?(?:[a-z0-9-]+\.)*goconsensus\.com\//i, '')
    .split(/[?#/]/)[0];
  return DEMO_ID_PATTERN.test(id) ? id : undefined;
}

/** Fields stored by `consensusFields` in the Studio. */
export interface ConsensusDemoFields {
  consensusId?: string | null;
  consensusTitle?: string | null;
  consensusDescription?: string | null;
}
