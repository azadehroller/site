/**
 * Single source of truth for Legal Notice options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * The block matches the "IMPORTANT INFORMATION" card on live
 * roller.software/features/capital (product-launch-card module): a white
 * rounded card with a red eyebrow, an H2, an intro line, a thin rule, then
 * one paragraph per region (bold region name on its own line, then the
 * text) and an optional closing paragraph.
 *
 * Feature pages only. White section, no background choice (live). Section
 * spacing reuses the Standalone Two Column steps; live has no space above
 * the card and 80px below, so "Space above" starts at none.
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

export const LEGAL_NOTICE_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/** Editor limits, shared by schema validation and the component. */
export const LEGAL_NOTICE_LIMITS = {
  eyebrowMax: 60,
  headingMax: 120,
  /** Soft limit: longer text still renders. */
  introRecommendedMax: 300,
  regionsMin: 1,
  regionsMax: 12,
  regionLabelMax: 40,
  /** Soft limit: live's longest region text (Australia) is about 330 characters. */
  regionTextRecommendedMax: 600,
  closingRecommendedMax: 400,
} as const;

export const LEGAL_NOTICE_DEFAULTS = {
  eyebrow: 'IMPORTANT INFORMATION',
  paddingTop: 'none',
  paddingBottom: 'default',
} as const;

export type LegalNoticePadding = StandaloneTwoColumnPadding;

export const resolveLegalNoticePadding = resolveStandaloneTwoColumnPadding;
