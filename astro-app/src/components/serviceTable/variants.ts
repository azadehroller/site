export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type { BlockLink } from '../foundation/blockLink';
import type { ServiceTablePadding } from './options';

export interface ServiceTableRow {
  _key?: string;
  name?: string;
  /** Paragraphs and bullet lists. */
  body?: PortableTextBlock[] | null;
  /** Plain text on the right. Not shown when the row has a link. */
  price?: string;
  link?: BlockLink | null;
}

export interface ServiceTable {
  _key?: string;
  title?: string;
  rows?: ServiceTableRow[] | null;
  /** Small print under the rows. */
  note?: string;
}

export interface ServiceTableProps {
  _type?: 'serviceTableBlock';
  _key?: string;
  tables?: ServiceTable[] | null;
  paddingTop?: ServiceTablePadding;
  paddingBottom?: ServiceTablePadding;
  documentId?: string;
  documentType?: string;
}
