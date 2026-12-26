/**
 * Headings and quotes inside list items, for PortableText.
 *
 * `astro-portabletext` prints such an item once per part (bold text, link, nested list), so its text shows
 * several times. Here the item becomes a plain one, and the heading or quote becomes a mark around its text.
 */
interface Block {
  _type?: string;
  style?: string;
  listItem?: string;
  markDefs?: { _type: string; _key: string; [key: string]: unknown }[];
  children?: { marks?: string[]; [key: string]: unknown }[];
  [key: string]: unknown;
}

/** Sorts before the other keys, which makes it the outermost mark. */
const KEY = '00listHeading';

export function listHeadings<T>(blocks: T[]): T[] {
  return (blocks as Block[]).map((block) => {
    if (!block?.listItem) return block;
    if (!block.style) return { ...block, style: 'normal' };
    if (!/^(h[2-6]|blockquote)$/.test(block.style) || !block.children?.length) return block;

    const styleDef = block.markDefs?.find((mark) => mark._type === 'blockStyle');
    return {
      ...block,
      style: 'normal',
      markDefs: [
        { _type: 'listHeading', _key: KEY, tag: block.style, css: styleDef?.css },
        ...(block.markDefs ?? []).filter((mark) => mark._type !== 'blockStyle'),
      ],
      children: block.children.map((child) => ({
        ...child,
        marks: [KEY, ...(child.marks ?? []).filter((mark) => mark !== styleDef?._key)],
      })),
    };
  }) as T[];
}
