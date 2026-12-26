import { cleanStega } from './stega';

const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };

/** Text or an attribute value for XML and HTML, without stega and control characters. */
export const escapeXml = (value: unknown): string => cleanStega(String(value ?? '').replace(/\s+/g, ' ')).replace(/[&<>"']/g, (char) => ENTITIES[char]);
