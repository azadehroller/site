export * from './options';

import type { FormButton } from '../webinar/variants';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { StandaloneTwoColumnPadding } from '../standaloneTwoColumn/options';
import type { EventAgendaDesign } from './options';

interface EventBlock {
  _key?: string;
  documentId?: string;
  documentType?: string;
}

export interface EventLink {
  label?: string;
  href?: string;
  openInNewTab?: boolean;
}

export interface EventAgendaItem {
  _key?: string;
  time?: string;
  text?: string;
}

export interface EventAgendaDay {
  _key?: string;
  label?: string;
  weekday?: string;
  date?: string;
  items?: EventAgendaItem[] | null;
}

export interface EventAgendaProps extends EventBlock {
  _type?: 'eventAgendaBlock';
  design?: EventAgendaDesign;
  anchorId?: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
  /** Cards only: small print under the heading. */
  note?: string;
  days?: EventAgendaDay[] | null;
  /** Accordion only. */
  button?: EventLink | null;
  /** Accordion only: decorative, on the right from 1024px. */
  backgroundImage?: StandaloneTwoColumnImage | null;
}

export interface EventPartner {
  _key?: string;
  logo?: StandaloneTwoColumnImage | null;
  text?: string;
  href?: string;
}

export interface EventPartnerCardsProps extends EventBlock {
  _type?: 'eventPartnerCardsBlock';
  heading?: string;
  partners?: EventPartner[] | null;
}

export interface EventSignupProps extends EventBlock {
  _type?: 'eventSignupBlock';
  anchorId?: string;
  eyebrow?: string;
  heading?: string;
  text?: string;
  button?: FormButton;
  paddingTop?: StandaloneTwoColumnPadding;
  paddingBottom?: StandaloneTwoColumnPadding;
}
