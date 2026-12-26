/**
 * Styles an editor put on single tags in a HubSpot post, kept so the post looks as it did there.
 * They are stored as CSS text in Sanity, so only known properties with plain values get through.
 */
import { stegaClean } from '@sanity/client/stega';

const PROPERTIES = new Set([
  'background-color', 'border', 'border-style', 'border-width', 'color', 'float', 'font-family', 'font-size',
  'font-style', 'font-weight', 'height', 'letter-spacing', 'line-height', 'margin', 'margin-bottom', 'margin-left',
  'margin-right', 'margin-top', 'max-width', 'padding', 'padding-left', 'text-align', 'vertical-align',
  'white-space-collapse', 'width',
]);

/** Letters, numbers, units and font names. The only functions allowed are colours. */
const VALUE = /^(?:[\w\s.,'"%#+-]|rgba?\([\d\s.,%/]+\)|hsla?\([\d\s.,%/a-z]+\))+$/i;

/** The safe declarations in a stored CSS text, or undefined when there are none. */
export const blogStyle = (css: unknown): string | undefined => {
  if (typeof css !== 'string') return undefined;
  const safe = stegaClean(css)
    .split(';')
    .map((declaration) => {
      const colon = declaration.indexOf(':');
      return [declaration.slice(0, colon).trim().toLowerCase(), declaration.slice(colon + 1).trim()];
    })
    .filter(([property, value]) => PROPERTIES.has(property) && VALUE.test(value))
    .map(([property, value]) => `${property}: ${value}`);
  return safe.length ? safe.join('; ') : undefined;
};

/** The style kept for a whole paragraph, heading or list item: its `blockStyle` annotation. */
export const blockStyle = (node?: { markDefs?: { _type?: string }[] | null }): string | undefined =>
  blogStyle((node?.markDefs?.find((mark) => mark?._type === 'blockStyle') as { css?: string } | undefined)?.css);
