export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import { WEB_LINK_PROTOCOLS, safeHref } from '@utils/safeHref';
import { cleanStega } from '@utils/stega';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { HubspotFormRef } from '../webinar/variants';
import {
  AFTER_SUBMIT_ACTIONS,
  GATED_CONTENT_DEFAULTS,
  resolveOption,
  type AfterSubmitAction,
  type GatedContentAlignment,
  type GatedContentBackground,
  type GatedContentFormWidth,
  type GatedContentImageSize,
  type GatedContentLayout,
  type GatedContentListSpacing,
  type GatedContentSpaceAbove,
  type GatedContentSpaceBelow,
  type GatedContentSubmitColor,
  type GatedContentSubmitWidth,
  type ReportEyebrowColor,
  type ReportH1,
} from './options';

/** What an editor sets for the moment a form is sent. */
export interface AfterSubmit {
  action?: AfterSubmitAction;
  /** File or page to open. The query puts an uploaded PDF here and in `linkUrl`. */
  url?: string;
  /** One paragraph per line. */
  message?: string;
  /** Words before the link, e.g. "Access the eBook". */
  linkIntro?: string;
  linkLabel?: string;
  linkUrl?: string;
}

/** A thanks message ready to render: clean text and a checked link. */
export interface ThanksMessage {
  paragraphs: string[];
  link?: { intro: string; label: string; href: string };
}

/**
 * Turns the after-submit fields into props for HubspotForm and FormDialog.
 * Unset, incomplete or unsafe values give `{}`: HubSpot's own setting applies.
 */
export function resolveAfterSubmit(value: AfterSubmit | null | undefined): {
  redirectUrl?: string;
  thanks?: ThanksMessage;
} {
  const action = resolveOption(AFTER_SUBMIT_ACTIONS, cleanStega(value?.action), GATED_CONTENT_DEFAULTS.afterSubmit);

  if (action === 'url') {
    return { redirectUrl: safeHref(cleanStega(value?.url).trim(), WEB_LINK_PROTOCOLS) };
  }

  if (action === 'message') {
    // Split first: cleanStega removes line breaks too.
    const paragraphs = (value?.message ?? '').split('\n').map(cleanStega).filter(Boolean);
    const label = cleanStega(value?.linkLabel).trim();
    const href = safeHref(cleanStega(value?.linkUrl).trim(), WEB_LINK_PROTOCOLS);
    const link = label && href ? { intro: cleanStega(value?.linkIntro).trim(), label, href } : undefined;
    return paragraphs.length > 0 || link ? { thanks: { paragraphs, link } } : {};
  }

  return {};
}

export interface GatedContentProps {
  _type?: 'gatedContentBlock';
  _key?: string;
  anchorId?: string;
  layout?: GatedContentLayout;
  eyebrow?: string;
  eyebrowColor?: ReportEyebrowColor;
  heading?: string;
  h1?: ReportH1;
  body?: PortableTextBlock[];
  listSpacing?: GatedContentListSpacing;
  /** Report cover (split and heading-on-top layouts). */
  image?: StandaloneTwoColumnImage;
  imageSize?: GatedContentImageSize;
  /** Decorative image flush with the top edge (stacked layout). */
  topImage?: StandaloneTwoColumnImage;
  form?: HubspotFormRef | null;
  afterSubmit?: AfterSubmit | null;
  background?: GatedContentBackground;
  align?: GatedContentAlignment;
  submitColor?: GatedContentSubmitColor;
  submitWidth?: GatedContentSubmitWidth;
  formWidth?: GatedContentFormWidth;
  spaceAbove?: GatedContentSpaceAbove;
  spaceBelow?: GatedContentSpaceBelow;
  documentId?: string;
  documentType?: string;
}
