import { cleanStega } from './stega';
import type { SanityEditInfo } from './visualEditing';

/**
 * Visual-editing targets for one page section: the block, one of its fields,
 * or an item (and its field) in one of its arrays. Every helper returns null
 * outside a Sanity document (e.g. Storybook).
 */
export function createBlockEditInfo(
  documentId: string | undefined,
  documentType: string | undefined,
  blockKey: string | undefined,
) {
  const key = cleanStega(blockKey);
  const block: SanityEditInfo | null =
    documentId && documentType && key
      ? { id: documentId, type: documentType, path: `sections[_key=="${key}"]` }
      : null;

  const field = (path: string): SanityEditInfo | null =>
    block ? { ...block, path: `${block.path}.${path}` } : null;

  const item = (list: string, itemKey: string | undefined, path?: string): SanityEditInfo | null => {
    const cleanKey = cleanStega(itemKey);
    if (!cleanKey) return null;
    const base = `${list}[_key=="${cleanKey}"]`;
    return field(path ? `${base}.${path}` : base);
  };

  return { block, field, item };
}
