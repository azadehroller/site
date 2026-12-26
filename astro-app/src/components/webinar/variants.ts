export * from './options';

import type { PortableTextBlock } from '@portabletext/types';
import type { AfterSubmit } from '../gatedContent/variants';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  FormButtonAction,
  FormButtonStyle,
  PeopleDesign,
  WebinarHeroBackground,
  WebinarHeroDesign,
  WebinarHeroH1,
  WebinarHeroSpaceBelow,
  WebinarVideoMode,
} from './options';

/** The `hubspotForm` global a block references (resolved with `form->`). */
export interface HubspotFormRef {
  _id?: string;
  name?: string;
  portalId?: string;
  formId?: string;
  region?: string;
}

/** A button that opens a form in a popup, or a link. */
export interface FormButton {
  label?: string;
  style?: FormButtonStyle;
  action?: FormButtonAction;
  /** Link action: a path, URL or `#anchor`. */
  href?: string;
  form?: HubspotFormRef | null;
  /** Page to open after the form is sent. */
  redirectTo?: string;
  /** Wistia video to play after the form is sent (wins over redirectTo). */
  videoId?: string;
  /** Report pages: a file to open or a message to show. Wins over redirectTo. */
  afterSubmit?: AfterSubmit | null;
}

interface EditableBlock {
  _key?: string;
  documentId?: string;
  documentType?: string;
}

export interface WebinarHeroProps extends EditableBlock {
  _type?: 'webinarHeroBlock';
  design?: WebinarHeroDesign;
  background?: WebinarHeroBackground;
  /** Logo lockup above the heading. */
  logo?: StandaloneTwoColumnImage;
  eyebrow?: string;
  heading?: string;
  h1?: WebinarHeroH1;
  body?: PortableTextBlock[];
  button?: FormButton;
  image?: StandaloneTwoColumnImage;
  /** Largest width of the image in px. Unset: the full text width. */
  imageWidth?: number;
  video?: { wistiaId?: string; mode?: WebinarVideoMode };
  spaceBelow?: WebinarHeroSpaceBelow;
}

export interface Person {
  _key?: string;
  name?: string;
  role?: string;
  /** One company per line. */
  company?: string;
  photo?: StandaloneTwoColumnImage;
}

export interface PeopleGroup {
  _key?: string;
  title?: string;
  people?: Person[];
}

export interface PeopleBlockProps extends EditableBlock {
  _type?: 'peopleBlock';
  design?: PeopleDesign;
  groups?: PeopleGroup[];
  button?: FormButton;
  /** Glow design: starts 32px further right, as on live /party-parent. */
  shiftRight?: boolean;
}

export interface FormSectionProps extends EditableBlock {
  _type?: 'formSectionBlock';
  /** Event and general pages only: H2 above the form. */
  heading?: string;
  /** Under the heading. */
  text?: string;
  /** Event and general pages only. Unset is dark blue. */
  background?: 'darkBlue' | 'brightBlue';
  anchorId?: string;
  form?: HubspotFormRef | null;
  redirectTo?: string;
}
