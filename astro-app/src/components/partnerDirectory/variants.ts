export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { StandaloneTwoColumnPadding } from '../standaloneTwoColumn/options';
import type { PartnerFilterField } from './options';

/** One `integrationPartner` document. Every filter field holds option values. */
export interface DirectoryPartner extends Partial<Record<PartnerFilterField, string[] | null>> {
  _id: string;
  name?: string;
  profileSlug?: string;
  tier?: string | null;
  /** Place within the tier, lower first; partners without one follow, A to Z. */
  position?: number | null;
  verified?: boolean | null;
  logo?: StandaloneTwoColumnImage | null;
  text?: string | null;
  /** Extra search words, not shown. */
  keywords?: string[] | null;
}

export interface PartnerDirectoryTab {
  _key?: string;
  label?: string;
  href?: string;
  icon?: string | null;
}

export interface PartnerDirectoryProps {
  _type?: 'partnerDirectoryBlock';
  _key?: string;
  anchorId?: string;
  tabs?: PartnerDirectoryTab[] | null;
  heading?: string;
  partners?: DirectoryPartner[] | null;
  paddingTop?: StandaloneTwoColumnPadding;
  paddingBottom?: StandaloneTwoColumnPadding;
  documentId?: string;
  documentType?: string;
}
