import { cleanStega } from '@utils/stega';
import {
  CONSENSUS_ACTION,
  consensusDemoUrl,
  parseConsensusId,
  type ConsensusDemoFields,
} from './options';

export interface ConsensusDemo {
  id: string;
  title: string;
  description: string;
  url: string;
  /** Attributes that make a button or link open the demo (ui/ConsensusTrigger.astro). */
  attrs: Record<string, string>;
}

/** The demo in these fields, or undefined without a valid ID. `label` is the title when none is set. */
export function consensusDemo(
  fields: ConsensusDemoFields | null | undefined,
  label?: string | null,
): ConsensusDemo | undefined {
  const id = parseConsensusId(cleanStega(fields?.consensusId));
  if (!id) return undefined;
  const title = cleanStega(fields?.consensusTitle).trim() || cleanStega(label).trim() || 'Product demo';
  return {
    id,
    title,
    description: cleanStega(fields?.consensusDescription).trim() || title,
    url: consensusDemoUrl(id),
    attrs: { 'data-consensus': id, 'data-consensus-title': title, 'aria-haspopup': 'dialog' },
  };
}

/** The demo a button opens, or undefined when its action is something else. */
export function buttonConsensusDemo(
  button: (ConsensusDemoFields & { action?: string | null; label?: string | null }) | null | undefined,
): ConsensusDemo | undefined {
  return cleanStega(button?.action) === CONSENSUS_ACTION.value
    ? consensusDemo(button, button?.label)
    : undefined;
}
